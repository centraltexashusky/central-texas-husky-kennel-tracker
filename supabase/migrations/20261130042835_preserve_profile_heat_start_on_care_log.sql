-- Preserve a profile-only heat start when a newer heat log advances Last heat.
-- A profile edit by itself is a correction and does not create a history entry.
create function cuddle_stay_private.preserve_profile_heat_start()
returns trigger language plpgsql security invoker set search_path = '' as $$
declare
  prior_date text := old.payload->>'lastHeat';
  latest_date text := new.payload->>'lastHeat';
  previous_history jsonb := case when jsonb_typeof(old.payload->'heatHistory') = 'array'
    then old.payload->'heatHistory' else '[]'::jsonb end;
  history jsonb := new.payload->'heatHistory';
begin
  if prior_date is null or latest_date is null or prior_date >= latest_date
    or prior_date !~ '^\d{4}-\d{2}-\d{2}$' or not pg_input_is_valid(prior_date, 'date')
    or jsonb_typeof(history) is distinct from 'array' then
    return new;
  end if;
  -- The previously saved date must be profile-only, and the latest date must
  -- have been added by this update. Corrections to existing logs stay intact.
  if exists (select 1 from jsonb_array_elements(previous_history) entry where entry->>'date' in (prior_date, latest_date))
    or exists (select 1 from jsonb_array_elements(history) entry where entry->>'date' = prior_date)
    or not exists (select 1 from jsonb_array_elements(history) entry where entry->>'date' = latest_date) then
    return new;
  end if;
  new.payload := jsonb_set(new.payload, '{heatHistory}', history || jsonb_build_array(jsonb_build_object(
    'id', 'profile-heat-' || prior_date,
    'type', 'Heat start',
    'date', prior_date,
    'note', 'Recorded in the dog’s profile.',
    'source', 'owned-profile-heat-date'
  )));
  return new;
end;
$$;
revoke all on function cuddle_stay_private.preserve_profile_heat_start() from public, anon, authenticated;

create trigger preserve_profile_heat_start
before update of payload on cuddle_stay.kennel_records
for each row when (
  old.type = 'ownedDog' and new.type = 'ownedDog' and new.payload->>'sex' = 'Female'
  and (old.payload->>'lastHeat') is distinct from (new.payload->>'lastHeat')
)
execute function cuddle_stay_private.preserve_profile_heat_start();

-- Return the row after triggers so the newly preserved date appears immediately.
CREATE OR REPLACE FUNCTION cuddle_stay.append_owned_care_log(p_log jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare
  dog cuddle_stay.kennel_records%rowtype;
  daily cuddle_stay.kennel_records%rowtype;
  entry jsonb; projection jsonb; existing jsonb; history jsonb;
  source_a jsonb; source_b jsonb; field text; care_type text;
  work_date date; daily_id text; log_id text; actor_name text;
  last_field text; source_field text; next_field text; interval_days integer;
  stamp text := to_char(clock_timestamp() at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"');
begin
  if auth.uid() is null or not cuddle_stay_private.kennel_is_staff_member() then
    raise exception 'Staff access is required to log care.' using errcode='42501';
  end if;
  log_id := p_log->>'id'; care_type := p_log->>'careType';
  if jsonb_typeof(p_log) is distinct from 'object' or octet_length(p_log::text)>100000
    or coalesce(log_id,'') !~ '^[A-Za-z0-9_-]{1,120}$'
    or coalesce(p_log->>'date','') !~ '^\d{4}-\d{2}-\d{2}$'
    or care_type is null or care_type <> all(array['Bath','Training','Treadmill','Scooter','Yard Run','Heat Note','Medical/Behavior Note']) then
    raise exception 'Invalid care log.' using errcode='22023';
  end if;
  work_date := (p_log->>'date')::date; daily_id := 'dailyTask-' || work_date::text;
  if care_type in ('Treadmill','Scooter','Yard Run') and
    (coalesce(p_log->>'minutes','') !~ '^\d+(\.\d+)?$' or (p_log->>'minutes')::numeric <= 0) then
    raise exception 'Enter exercise minutes before saving.' using errcode='22023';
  end if;
  -- Same lock order as the existing admin correction RPC: dog then daily source.
  select * into dog from cuddle_stay.kennel_records where id=p_log->>'dogId'
    and type='ownedDog' and organization_id=cuddle_stay_private.cuddle_stay_organization_id() for update;
  if not found or coalesce(dog.payload->>'removed','false')='true' then
    raise exception 'This dog is no longer available.' using errcode='P0002';
  end if;
  if care_type='Heat Note' and coalesce(dog.payload->>'sex','')<>'Female' then
    raise exception 'Heat notes can only be logged for female dogs.' using errcode='22023';
  end if;
  select payload->>'name' into actor_name from cuddle_stay.kennel_records
    where type='settingsUser' and organization_id=dog.organization_id
      and lower(payload->>'email')=lower(cuddle_stay.kennel_auth_email())
      and coalesce(payload->>'removed','false')<>'true'
    order by updated_at desc limit 1;
  entry := jsonb_build_object('id',log_id,'dogId',dog.id,
    'dogName',coalesce(nullif(dog.payload->>'callName',''),nullif(dog.payload->>'dogName',''),'Dog'),
    'careType',care_type,'date',work_date::text,'minutes',coalesce(p_log->'minutes','""'::jsonb),
    'note',coalesce(p_log->>'note',''),'mediaItems',coalesce(p_log->'mediaItems','[]'::jsonb),
    'alertAdmin',case when care_type='Medical/Behavior Note' and p_log->>'alertAdmin'='Yes' then 'Yes' else '' end,
    'loggedAt',stamp,'completedBy',coalesce(nullif(actor_name,''),'Staff'),
    'completedEmail',cuddle_stay.kennel_auth_email(),'submittedByUserId',auth.uid());
  if jsonb_typeof(entry->'mediaItems')<>'array' then raise exception 'Invalid care media.' using errcode='22023'; end if;
  insert into cuddle_stay.kennel_records(id,type,organization_id,user_id,helper_email,payload)
    values(daily_id,'dailyTask',dog.organization_id,auth.uid(),cuddle_stay.kennel_auth_email(),
      jsonb_build_object('id',daily_id,'type','dailyTask','date',work_date::text,'submittedAt',stamp,
        'helperName','Team completed work','helperEmail','','helperKey','','structuredCareLogs','[]'::jsonb,'careLogs','[]'::jsonb))
    on conflict(id) do nothing;
  select * into daily from cuddle_stay.kennel_records where id=daily_id and type='dailyTask'
    and organization_id=dog.organization_id for update;
  if not found or coalesce(daily.payload->>'removed','false')='true' then
    raise exception 'The daily record is unavailable.' using errcode='40001';
  end if;
  source_a := coalesce(daily.payload->'structuredCareLogs',daily.payload->'careLogs','[]'::jsonb);
  source_b := coalesce(daily.payload->'careLogs',daily.payload->'structuredCareLogs','[]'::jsonb);
  if jsonb_typeof(source_a)<>'array' or jsonb_typeof(source_b)<>'array' then
    raise exception 'The daily history needs administrator review.' using errcode='22023';
  end if;
  select value into existing from jsonb_array_elements(source_a || source_b) where value->>'id'=log_id limit 1;
  if found then
    -- A retry after an uncertain response returns the durable entry, including
    -- any later admin correction. It never appends or overwrites a second copy.
    if existing->>'dogId' is distinct from dog.id or existing->>'careType' is distinct from care_type
      or existing->>'date' is distinct from work_date::text or existing->>'submittedByUserId' is distinct from auth.uid()::text then
      raise exception 'This care submission ID is already in use.' using errcode='23505';
    end if;
    return jsonb_build_object('daily',daily.payload,'dog',dog.payload,'log',existing,'inserted',false);
  end if;
  field := case care_type when 'Bath' then 'bathHistory' when 'Training' then 'trainingLogs'
    when 'Heat Note' then 'heatHistory' when 'Medical/Behavior Note' then 'careNotesHistory' else 'exerciseLogs' end;
  history := coalesce(dog.payload->field,'[]'::jsonb);
  if jsonb_typeof(history)<>'array' then raise exception 'The dog history needs administrator review.' using errcode='22023'; end if;
  projection := jsonb_build_object('id',daily_id||'-'||log_id||'-'||case when care_type='Medical/Behavior Note' then 'Medical/Care' else care_type end,
    'sourceDailyTaskId',daily_id,'sourceCareLogId',log_id,
    'type',case when care_type='Medical/Behavior Note' then 'Medical/Care' else care_type end,
    'date',work_date::text,'minutes',entry->'minutes','note',entry->>'note','mediaItems',entry->'mediaItems',
    'completedBy',entry->>'completedBy','loggedAt',stamp);
  dog.payload := jsonb_set(dog.payload,array[field],jsonb_build_array(projection)||history);
  last_field := case care_type when 'Bath' then 'lastBath' when 'Training' then 'lastTrainingDate' when 'Heat Note' then 'lastHeat'
    when 'Medical/Behavior Note' then null else 'lastExerciseDate' end;
  source_field := case care_type when 'Bath' then 'bathUpdatedFromDailyTaskId' when 'Training' then 'lastTrainingUpdatedFromDailyTaskId'
    when 'Heat Note' then 'heatUpdatedFromDailyTaskId' else 'lastExerciseUpdatedFromDailyTaskId' end;
  if last_field is not null and coalesce(dog.payload->>last_field,'')<=work_date::text then
    dog.payload := dog.payload || jsonb_build_object(last_field,work_date::text,source_field,daily_id);
    if care_type in ('Bath','Heat Note') then
      next_field := case care_type when 'Bath' then 'nextBath' else 'nextHeat' end;
      interval_days := case when care_type='Bath' then coalesce(nullif(dog.payload->>'bathIntervalDays',''),'0')::integer
        else coalesce(nullif(dog.payload->>'heatCycleLengthDays',''),'183')::integer end;
      dog.payload := dog.payload || jsonb_build_object(next_field,case when interval_days>0 then (work_date+interval_days)::text else '' end);
      if care_type='Bath' then dog.payload := dog.payload || jsonb_build_object('bathUpdatedFromDailyTaskDate',work_date::text); end if;
    end if;
  end if;
  source_a := jsonb_build_array(entry)||source_a; source_b := jsonb_build_array(entry)||source_b;
  daily.payload := daily.payload || jsonb_build_object('structuredCareLogs',source_a,'careLogs',source_b,'updatedAt',stamp);
  daily.payload := daily.payload || jsonb_build_object('careSummary',jsonb_build_object(
    'total',jsonb_array_length(source_a),
    'dogsLogged',(select count(distinct value->>'dogId') from jsonb_array_elements(source_a)),
    'alerts',(select count(*) from jsonb_array_elements(source_a) where value->>'careType' in ('Heat Note','Medical/Behavior Note'))));
  dog.payload := dog.payload || jsonb_build_object('updatedAt',stamp);
  update cuddle_stay.kennel_records set payload=daily.payload,updated_at=stamp::timestamptz where id=daily.id;
  update cuddle_stay.kennel_records set payload=dog.payload,updated_at=stamp::timestamptz where id=dog.id
    returning payload into dog.payload;
  return jsonb_build_object('daily',daily.payload,'dog',dog.payload,'log',entry,'inserted',true);
end;
$function$;
