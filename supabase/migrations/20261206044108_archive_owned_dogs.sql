-- Archive metadata is changed through its dedicated operation. A profile save
-- from a previously opened tab can still update the profile but cannot restore it.
create function cuddle_stay_private.preserve_owned_dog_archive()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  if tg_op = 'UPDATE' then
    if current_setting('cuddle_stay.owned_dog_archive_id', true) = new.id
        and cuddle_stay_private.kennel_is_admin() then
      return new;
    end if;
    if old.payload ? 'ownedArchive' then
      new.payload := jsonb_set(new.payload, '{ownedArchive}', old.payload->'ownedArchive');
      return new;
    end if;
  end if;
  new.payload := new.payload - 'ownedArchive';
  return new;
end;
$$;

revoke all on function cuddle_stay_private.preserve_owned_dog_archive() from public, anon, authenticated;

create trigger preserve_owned_dog_archive
before insert or update of payload on cuddle_stay.kennel_records
for each row when (new.type = 'ownedDog')
execute function cuddle_stay_private.preserve_owned_dog_archive();

create function cuddle_stay.set_owned_dog_archived(p_dog_id text, p_archived boolean)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  dog cuddle_stay.kennel_records%rowtype;
  stamp timestamptz;
  stamped text;
begin
  if auth.uid() is null or not cuddle_stay_private.kennel_is_admin() then
    raise exception 'Only admins can archive or restore dogs.' using errcode = '42501';
  end if;
  if p_archived is null then
    raise exception 'Choose whether to archive or restore this dog.' using errcode = '22023';
  end if;

  select * into dog
  from cuddle_stay.kennel_records
  where id = p_dog_id and type = 'ownedDog'
    and organization_id = cuddle_stay_private.cuddle_stay_organization_id()
  for update;
  if not found or coalesce(dog.payload->>'removed', 'false') = 'true' then
    raise exception 'This dog is no longer available.' using errcode = 'P0002';
  end if;
  if (nullif(dog.payload->'ownedArchive'->>'archivedAt', '') is not null) = p_archived then
    return dog.payload;
  end if;

  stamp := clock_timestamp();
  stamped := to_char(stamp at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"');
  perform set_config('cuddle_stay.owned_dog_archive_id', dog.id, true);
  update cuddle_stay.kennel_records
  set payload = dog.payload || jsonb_build_object(
    'ownedArchive', jsonb_build_object(
      'archivedAt', case when p_archived then stamped else '' end,
      'changedAt', stamped,
      'changedBy', auth.uid()
    ),
    'updatedAt', stamped
  ), updated_at = stamp
  where id = dog.id and type = dog.type and organization_id = dog.organization_id
  returning payload into dog.payload;
  perform set_config('cuddle_stay.owned_dog_archive_id', '', true);
  return dog.payload;
end;
$$;

revoke all on function cuddle_stay.set_owned_dog_archived(text, boolean) from public, anon;
grant execute on function cuddle_stay.set_owned_dog_archived(text, boolean) to authenticated;
