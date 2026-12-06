-- Profile saves from older or stale tabs cannot replace recorded weigh-ins.
create function cuddle_stay_private.preserve_owned_dog_weights()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  if tg_op = 'UPDATE' then
    if current_setting('cuddle_stay.owned_dog_weight_id', true) = new.id
       and cuddle_stay_private.kennel_is_staff_member() then
      return new;
    end if;
    if jsonb_typeof(old.payload->'weightHistory') = 'array' and old.payload->'weightHistory' <> '[]'::jsonb then
      new.payload := (new.payload - 'legacyWeightLbs') || jsonb_build_object(
        'weightHistory', old.payload->'weightHistory', 'weightLbs', old.payload->'weightLbs'
      );
      if old.payload ? 'legacyWeightLbs' then
        new.payload := jsonb_set(new.payload, '{legacyWeightLbs}', old.payload->'legacyWeightLbs');
      end if;
      return new;
    end if;
  end if;
  new.payload := new.payload - 'weightHistory' - 'legacyWeightLbs';
  return new;
end;
$$;

revoke all on function cuddle_stay_private.preserve_owned_dog_weights() from public, anon, authenticated;

create trigger preserve_owned_dog_weights
before insert or update of payload on cuddle_stay.kennel_records
for each row when (new.type = 'ownedDog')
execute function cuddle_stay_private.preserve_owned_dog_weights();

create function cuddle_stay.record_owned_dog_weight(
  p_dog_id text, p_entry_id text, p_measured_on date, p_weight_lbs numeric
) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  dog cuddle_stay.kennel_records%rowtype;
  history jsonb;
  existing_entry jsonb;
  latest_weight jsonb;
  stamp timestamptz;
  stamped text;
begin
  if auth.uid() is null or not cuddle_stay_private.kennel_is_staff_member() then
    raise exception 'Staff access is required to log weight.' using errcode = '42501';
  end if;
  if coalesce(p_entry_id, '') !~ '^[a-zA-Z0-9_-]{1,100}$' or p_measured_on is null
    or not isfinite(p_measured_on) or p_measured_on < date '0001-01-01'
    or p_measured_on > (now() at time zone 'America/Chicago')::date
    or p_weight_lbs is null or p_weight_lbs::text in ('NaN', 'Infinity', '-Infinity') or p_weight_lbs < 0.1 then
    raise exception 'Enter a valid weigh-in date and weight of at least 0.1 lbs.' using errcode = '22023';
  end if;

  select * into dog
  from cuddle_stay.kennel_records
  where id = p_dog_id and type = 'ownedDog'
    and organization_id = cuddle_stay_private.cuddle_stay_organization_id()
  for update;
  if not found or coalesce(dog.payload->>'removed', 'false') = 'true' then
    raise exception 'This dog is no longer available.' using errcode = 'P0002';
  end if;

  history := case when jsonb_typeof(dog.payload->'weightHistory') = 'array'
    then dog.payload->'weightHistory' else '[]'::jsonb end;
  select entry into existing_entry from jsonb_array_elements(history) entry where entry->>'id' = p_entry_id;
  if found then
    if existing_entry->>'measuredOn' <> p_measured_on::text or (existing_entry->>'weightLbs')::numeric <> p_weight_lbs then
      raise exception 'This weigh-in was already saved with different values.' using errcode = '22023';
    end if;
    return dog.payload;
  end if;
  if nullif(dog.payload->'ownedArchive'->>'archivedAt', '') is not null then
    raise exception 'Restore this dog before recording a new weigh-in.' using errcode = '22023';
  end if;

  if history = '[]'::jsonb and nullif(dog.payload->>'weightLbs', '') is not null then
    dog.payload := jsonb_set(dog.payload, '{legacyWeightLbs}', dog.payload->'weightLbs');
  end if;
  stamp := clock_timestamp();
  stamped := to_char(stamp at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"');
  history := history || jsonb_build_array(jsonb_build_object(
    'id', p_entry_id, 'measuredOn', p_measured_on::text, 'weightLbs', p_weight_lbs,
    'recordedAt', stamped, 'recordedBy', auth.uid()
  ));
  select entry->'weightLbs' into latest_weight from jsonb_array_elements(history) entry
    order by entry->>'measuredOn' desc, entry->>'recordedAt' desc, entry->>'id' desc limit 1;

  perform set_config('cuddle_stay.owned_dog_weight_id', dog.id, true);
  update cuddle_stay.kennel_records
  set payload = dog.payload || jsonb_build_object('weightHistory', history, 'weightLbs', latest_weight, 'updatedAt', stamped),
      updated_at = stamp
  where id = dog.id and type = dog.type and organization_id = dog.organization_id
  returning payload into dog.payload;
  perform set_config('cuddle_stay.owned_dog_weight_id', '', true);
  return dog.payload;
end;
$$;

revoke all on function cuddle_stay.record_owned_dog_weight(text, text, date, numeric) from public, anon;
grant execute on function cuddle_stay.record_owned_dog_weight(text, text, date, numeric) to authenticated;
