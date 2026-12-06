-- Update only selected health fields and append attributed history under row locks.
create or replace function cuddle_stay.record_owned_vaccinations_bulk(
  p_given_on date, p_assignments jsonb, p_due_dates jsonb, p_note text
) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  org uuid := cuddle_stay_private.cuddle_stay_organization_id();
  dog cuddle_stay.kennel_records%rowtype;
  selected record; shot record; due_entry record;
  history jsonb; changes jsonb; new_entries jsonb;
  given text := p_given_on::text;
  last_given text; due text; current_due text;
  author_name text; note_text text := btrim(coalesce(p_note,''));
  stamp timestamptz; stamped text;
  saved jsonb := '[]'::jsonb; recorded integer := 0; skipped integer := 0;
  fields text[] := array['rabiesDate','dhppDate','bordetellaDate','leptospirosisDate','heartwormDate'];
begin
  if auth.uid() is null or not cuddle_stay_private.kennel_is_staff_member() or org is null then
    raise exception 'Staff access is required to record vaccinations.' using errcode = '42501';
  end if;
  if p_given_on is null or p_given_on < date '0001-01-01' or not isfinite(p_given_on) or p_given_on > (current_timestamp at time zone 'America/Chicago')::date
    or jsonb_typeof(p_assignments) is distinct from 'object' or p_assignments = '{}'::jsonb
    or octet_length(p_assignments::text) > 14000 or length(note_text) > 500
    or jsonb_typeof(p_due_dates) is distinct from 'object' then
    raise exception 'Choose a valid administration date, dogs, and vaccinations.' using errcode = '22023';
  end if;
  if (select count(*) from jsonb_each(p_assignments)) > 40 then
    raise exception 'Too many dogs in one vaccination batch.' using errcode = '22023';
  end if;
  for due_entry in select key,value from jsonb_each_text(p_due_dates) loop
    if due_entry.key <> all(fields)
      or due_entry.value is null or due_entry.value !~ '^\d{4}-\d{2}-\d{2}$'
      or not pg_input_is_valid(due_entry.value,'date') or due_entry.value <= given then
      raise exception 'A next due date must be after the date given.' using errcode = '22023';
    end if;
  end loop;
  select payload->>'name' into author_name from cuddle_stay.kennel_records
    where type = 'settingsUser' and organization_id = org
      and lower(payload->>'email') = lower(cuddle_stay.kennel_auth_email())
      and coalesce(payload->>'removed','false') <> 'true'
    order by updated_at desc limit 1;

  for selected in select key,value from jsonb_each(p_assignments) order by key loop
    if jsonb_typeof(selected.value) is distinct from 'array' or selected.value = '[]'::jsonb then
      raise exception 'Choose at least one vaccination or prevention for each selected dog.' using errcode = '22023';
    end if;
    if exists (select 1 from jsonb_array_elements_text(selected.value) item
      where item is null or item <> all(fields)) then
      raise exception 'Unknown vaccination or prevention type.' using errcode = '22023';
    end if;

    select * into dog from cuddle_stay.kennel_records
      where id = selected.key and type = 'ownedDog' and organization_id = org for update;
    if not found or coalesce(dog.payload->>'removed','false') = 'true' then
      raise exception 'A selected dog is no longer available. Reopen the form to refresh.' using errcode = 'P0002';
    end if;
    history := coalesce(nullif(dog.payload->'careNotesHistory','null'::jsonb),'[]'::jsonb);
    if jsonb_typeof(history) <> 'array' then
      raise exception 'A selected dog has an unreadable care history. Review its profile first.' using errcode = '22023';
    end if;
    changes := '{}'::jsonb;
    new_entries := '[]'::jsonb;
    stamp := clock_timestamp();
    stamped := to_char(stamp at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"');
    for shot in
      select * from (values
        ('rabiesDate','Rabies Vaccination','nextRabiesDate'),
        ('dhppDate','DHPP Vaccination','nextDhppDate'),
        ('bordetellaDate','Bordetella Vaccination','nextBordetellaDate'),
        ('leptospirosisDate','Leptospirosis Vaccination','nextLeptospirosisDate'),
        ('heartwormDate','Heartworm Medication','nextHeartwormDate')
      ) as types(field,history_type,due_field)
      where selected.value ? field
    loop
      last_given := dog.payload->>shot.field;
      if last_given = given or exists (select 1 from jsonb_array_elements(history) item
        where (item->>'sourceField' = shot.field or item->>'type' = shot.history_type)
          and split_part(item->>'date','T',1) = given) then
        skipped := skipped + 1;
        continue;
      end if;
      if last_given is null or last_given !~ '^\d{4}-\d{2}-\d{2}$' or not pg_input_is_valid(last_given,'date') or last_given < given then
        changes := changes || jsonb_build_object(shot.field,given);
        if shot.due_field is not null then
          due := p_due_dates->>shot.field;
          current_due := dog.payload->>shot.due_field;
          if due is not null or current_due <= given then
            changes := changes || jsonb_build_object(shot.due_field,coalesce(due,''));
          end if;
        end if;
      end if;
      new_entries := new_entries || jsonb_build_array(jsonb_build_object(
        'id','care-log-' || gen_random_uuid()::text,'type',shot.history_type,'date',given,'minutes','',
        'note',concat(shot.history_type,' recorded in bulk.',case when note_text <> '' then ' ' || note_text end),
        'mediaItems','[]'::jsonb,'completedBy',coalesce(nullif(author_name,''),'Staff'),
        'createdAt',stamped,'source','owned-bulk-vaccinations','sourceField',shot.field
      ));
      recorded := recorded + 1;
    end loop;

    if new_entries <> '[]'::jsonb then
      update cuddle_stay.kennel_records set
        payload = dog.payload || changes || jsonb_build_object('careNotesHistory',new_entries || history,'updatedAt',stamped),
        updated_at = stamp where id = dog.id returning payload into dog.payload;
      if not found then raise exception 'A selected dog could not be updated.' using errcode = '42501'; end if;
    end if;
    saved := saved || jsonb_build_array(dog.payload);
  end loop;
  return jsonb_build_object('dogs',saved,'recorded',recorded,'alreadyRecorded',skipped);
end;
$$;
revoke all on function cuddle_stay.record_owned_vaccinations_bulk(date,jsonb,jsonb,text) from public, anon;
grant execute on function cuddle_stay.record_owned_vaccinations_bulk(date,jsonb,jsonb,text) to authenticated;
notify pgrst, 'reload schema';

-- Fill missing due dates only for active owned dogs with a saved administration date.
update cuddle_stay.kennel_records as dog
set
  payload = dog.payload || jsonb_build_object(
    'nextBordetellaDate', to_char((dog.payload->>'bordetellaDate')::date + interval '1 year', 'YYYY-MM-DD'),
    'updatedAt', to_char(statement_timestamp() at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
  ),
  updated_at = statement_timestamp()
where dog.type = 'ownedDog'
  and dog.organization_id = cuddle_stay_private.cuddle_stay_organization_id()
  and coalesce(lower(dog.payload->>'removed'), 'false') <> 'true'
  and nullif(dog.payload->'ownedArchive'->>'archivedAt', '') is null
  and nullif(btrim(dog.payload->>'nextBordetellaDate'), '') is null
  and case when dog.payload->>'bordetellaDate' ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
            and pg_input_is_valid(dog.payload->>'bordetellaDate', 'date')
      then (dog.payload->>'bordetellaDate')::date <= (statement_timestamp() at time zone 'America/Chicago')::date
      else false end;
