-- Keep the saved projection in step with the same dates used in the profile.
-- This trigger sorts after preserve_profile_heat_start and sees the complete history.
create function cuddle_stay_private.refresh_owned_dog_heat_estimate()
returns trigger language plpgsql security invoker set search_path = '' as $$
declare
  first_start date;
  last_start date;
  start_count integer;
  interval_days integer;
begin
  if new.payload->>'sex' = 'Female' then
    with candidates as (
      select left(new.payload->>'lastHeat', 10) as start_date
      union all
      select left(entry->>'date', 10)
      from jsonb_array_elements(case when jsonb_typeof(new.payload->'heatHistory') = 'array'
        then new.payload->'heatHistory' else '[]'::jsonb end) entry
    ), valid_starts as (
      select case when start_date ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' and pg_input_is_valid(start_date, 'date')
        then start_date::date end as start_date
      from candidates
    )
    select min(start_date), max(start_date), count(distinct start_date)
    into first_start, last_start, start_count
    from valid_starts
    where start_date <= (now() at time zone 'America/Chicago')::date;
    if start_count >= 2 then
      interval_days := round((last_start - first_start)::numeric / (start_count - 1));
    end if;
  end if;

  new.payload := new.payload || jsonb_build_object(
    'heatCycleLengthDays', coalesce(to_jsonb(interval_days), '""'::jsonb),
    'nextHeat', coalesce(to_char(last_start + interval_days, 'YYYY-MM-DD'), '')
  );
  return new;
end;
$$;

revoke all on function cuddle_stay_private.refresh_owned_dog_heat_estimate() from public, anon, authenticated;

create trigger refresh_owned_dog_heat_estimate
before insert or update of payload on cuddle_stay.kennel_records
for each row when (new.type = 'ownedDog')
execute function cuddle_stay_private.refresh_owned_dog_heat_estimate();
