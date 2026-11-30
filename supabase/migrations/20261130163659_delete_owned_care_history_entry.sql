-- Remove one selected owned-dog care entry and its verified daily copies atomically.
create function cuddle_stay.delete_owned_care_history(
  p_dog_id text, p_history_field text, p_entry_index integer,
  p_expected_entry jsonb, p_expected_count integer
) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  dog cuddle_stay.kennel_records%rowtype;
  daily cuddle_stay.kennel_records%rowtype;
  entries jsonb; entry jsonb; remaining jsonb; latest jsonb;
  source_id text; log_id text; field text; source_entries jsonb; linked jsonb;
  copies integer; found_copy boolean := false; daily_payload jsonb;
  last_field text; source_field text; next_field text; latest_date text;
  interval_days integer; stamp timestamptz; stamp_text text;
begin
  if auth.uid() is null or not cuddle_stay_private.kennel_is_admin() then
    raise exception 'Only admins can delete care history.' using errcode = '42501';
  end if;
  if p_history_field is null or p_history_field <> all(array['exerciseLogs','trainingLogs','bathHistory','heatHistory','careNotesHistory'])
    or p_entry_index is null or p_entry_index < 0 or p_expected_entry is null or p_expected_count is null then
    raise exception 'Invalid care history entry.' using errcode = '22023';
  end if;

  -- Same lock order as care appends and edits: dog, then its daily record.
  select * into dog from cuddle_stay.kennel_records where id = p_dog_id and type = 'ownedDog'
    and organization_id = cuddle_stay_private.cuddle_stay_organization_id() for update;
  if not found or coalesce(dog.payload->>'removed','false') = 'true' then
    raise exception 'This dog is no longer available.' using errcode = 'P0002';
  end if;
  entries := dog.payload->p_history_field;
  entry := entries->p_entry_index;
  if jsonb_typeof(entries) is distinct from 'array' or entry is null or entry is distinct from p_expected_entry
    or jsonb_array_length(entries) <> p_expected_count then
    raise exception 'Care history changed. Close and reopen the entry before deleting.' using errcode = '40001';
  end if;
  remaining := entries - p_entry_index;
  source_id := nullif(entry->>'sourceDailyTaskId','');
  log_id := nullif(entry->>'sourceCareLogId','');
  if (source_id is null) <> (log_id is null) then
    raise exception 'This entry has an incomplete daily care link.' using errcode = '40001';
  end if;
  if source_id is not null and not exists (
    select 1 from jsonb_array_elements(remaining) item
    where item->>'sourceDailyTaskId' = source_id and item->>'sourceCareLogId' = log_id
  ) then
    select * into daily from cuddle_stay.kennel_records where id = source_id and type = 'dailyTask'
      and organization_id = dog.organization_id for update;
    if not found then
      raise exception 'The linked daily care record is unavailable.' using errcode = '40001';
    end if;
    daily_payload := daily.payload;
    foreach field in array array['structuredCareLogs','careLogs'] loop
      source_entries := daily.payload->field;
      if jsonb_typeof(source_entries) is distinct from 'array' then continue; end if;
      select count(*) into copies from jsonb_array_elements(source_entries) item where item->>'id' = log_id;
      if copies = 0 then continue; end if;
      select item into linked from jsonb_array_elements(source_entries) item where item->>'id' = log_id limit 1;
      if copies <> 1 or linked->>'dogId' is distinct from dog.id
        or coalesce(nullif(linked->>'date',''),daily.payload->>'date') is distinct from entry->>'date'
        or coalesce(linked->>'note','') <> coalesce(entry->>'note','')
        or coalesce(nullif(linked->>'minutes','0'),'') <> coalesce(nullif(entry->>'minutes','0'),'') then
        raise exception 'The linked daily care entry changed. Refresh and reopen.' using errcode = '40001';
      end if;
      select coalesce(jsonb_agg(item order by sequence),'[]'::jsonb) into source_entries
        from jsonb_array_elements(source_entries) with ordinality as items(item,sequence)
        where item->>'id' is distinct from log_id;
      daily_payload := jsonb_set(daily_payload,array[field],source_entries);
      found_copy := true;
    end loop;
    if not found_copy and p_history_field = 'bathHistory' and log_id = 'legacy-bath-' || dog.id
      and daily.payload->>'date' = entry->>'date' and jsonb_typeof(daily.payload->'dogsBathedIds') = 'array'
      and (daily.payload->'dogsBathedIds') ? dog.id then
      daily_payload := jsonb_set(daily_payload,'{dogsBathedIds}',(daily_payload->'dogsBathedIds') - dog.id);
      found_copy := true;
    end if;
    if not found_copy then
      raise exception 'The linked daily care entry is unavailable.' using errcode = '40001';
    end if;
  end if;

  stamp := clock_timestamp();
  stamp_text := to_char(stamp at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"');
  if daily_payload is not null then
    source_entries := case when jsonb_typeof(daily_payload->'structuredCareLogs') = 'array' then daily_payload->'structuredCareLogs'
      when jsonb_typeof(daily_payload->'careLogs') = 'array' then daily_payload->'careLogs' else '[]'::jsonb end;
    daily_payload := daily_payload || jsonb_build_object('updatedAt',stamp_text,'careSummary',(
      select jsonb_build_object('total',count(*),'dogsLogged',count(distinct nullif(item->>'dogId','')),
        'alerts',count(*) filter (where coalesce(item->>'careType',item->>'category','') ~* 'heat|medical|behavior'))
      from jsonb_array_elements(source_entries) item
    ));
    update cuddle_stay.kennel_records set payload = daily_payload, updated_at = stamp
      where id = daily.id returning payload into daily_payload;
  end if;

  dog.payload := jsonb_set(dog.payload,array[p_history_field],remaining) || jsonb_build_object('updatedAt',stamp_text);
  last_field := case p_history_field when 'exerciseLogs' then 'lastExerciseDate' when 'trainingLogs' then 'lastTrainingDate'
    when 'bathHistory' then 'lastBath' when 'heatHistory' then 'lastHeat' end;
  source_field := case p_history_field when 'exerciseLogs' then 'lastExerciseUpdatedFromDailyTaskId'
    when 'trainingLogs' then 'lastTrainingUpdatedFromDailyTaskId' when 'bathHistory' then 'bathUpdatedFromDailyTaskId'
    when 'heatHistory' then 'heatUpdatedFromDailyTaskId' end;
  if last_field is not null and nullif(entry->>'date','') = dog.payload->>last_field then
    select item into latest from jsonb_array_elements(remaining) with ordinality as items(item,sequence)
      where item->>'date' ~ '^\d{4}-\d{2}-\d{2}$' and pg_input_is_valid(item->>'date','date')
      order by item->>'date' desc, sequence limit 1;
    latest_date := coalesce(latest->>'date','');
    dog.payload := dog.payload || jsonb_build_object(last_field,latest_date,source_field,coalesce(latest->>'sourceDailyTaskId',''));
    if p_history_field = 'bathHistory' then
      dog.payload := dog.payload || jsonb_build_object('bathUpdatedFromDailyTaskDate',
        case when nullif(latest->>'sourceDailyTaskId','') is not null then latest_date else '' end);
    end if;
    if latest_date is distinct from entry->>'date' and p_history_field in ('heatHistory','bathHistory') then
      next_field := case p_history_field when 'heatHistory' then 'nextHeat' else 'nextBath' end;
      field := case p_history_field when 'heatHistory' then 'heatCycleLengthDays' else 'bathIntervalDays' end;
      interval_days := case when coalesce(dog.payload->>field,'') ~ '^\d{1,6}$'
        then (dog.payload->>field)::integer when p_history_field = 'heatHistory' then 183 else 0 end;
      if p_history_field = 'heatHistory' and interval_days = 0 then interval_days := 183; end if;
      dog.payload := dog.payload || jsonb_build_object(next_field,
        case when latest_date <> '' and interval_days > 0 then (latest_date::date + interval_days)::text else '' end);
    end if;
  end if;
  update cuddle_stay.kennel_records set payload = dog.payload, updated_at = stamp
    where id = dog.id returning payload into dog.payload;
  return jsonb_build_object('dog',dog.payload,'source',daily_payload);
end;
$$;
revoke all on function cuddle_stay.delete_owned_care_history(text,text,integer,jsonb,integer) from public, anon;
grant execute on function cuddle_stay.delete_owned_care_history(text,text,integer,jsonb,integer) to authenticated;
