-- Demonstration complaints so that the dashboard and reports can be evaluated.
-- Names and numbers are fictitious. Remove with: delete from public.complaints where is_demo;
do $$
declare
  cats public.complaint_category[] := array['water', 'electricity', 'roads', 'waste', 'sewerage', 'streetlights', 'illegal_dumping', 'municipal_property', 'water', 'roads', 'electricity', 'other'];
  depts text[] := array['DTIS', 'DTIS', 'DRT', 'DCD', 'DTIS', 'DTIS', 'DCD', 'DCD', 'DTIS', 'DRT', 'DTIS', 'OMM'];
  texts text[] := array[
    'Water is leaking from the pavement next to the meter and running down the street.',
    'The power has been off in our block since early this morning while neighbours have supply.',
    'A deep pothole has opened near the intersection and cars are swerving to avoid it.',
    'The refuse truck did not come on our normal collection day and the bins are still full.',
    'Sewage is coming out of the manhole on the corner and there is a strong smell.',
    'Four street lights in a row have not worked for two weeks and the road is dark at night.',
    'Building rubble has been dumped on the open stand behind the school.',
    'The fence of the community hall has been damaged and the gate cannot close.',
    'Very low water pressure every evening for the past week.',
    'The stormwater drain is blocked and the road floods when it rains.',
    'An electricity box on the pavement is open and the wires can be reached.',
    'I need help finding out which office deals with my request.'];
  places text[] := array['Tlhabane', 'Boitekong', 'Phokeng', 'Marikana', 'Lethabong', 'Rustenburg central', 'Phatsima', 'Kroondal'];
  statuses public.complaint_status[] := array['submitted', 'received', 'assigned', 'in_progress', 'resolved', 'closed', 'closed', 'resolved'];
  k int; s public.complaint_status; made timestamptz; cid uuid; step public.complaint_status; dept uuid;
begin
  for i in 0..35 loop
    k := i % 12 + 1;
    s := statuses[(i * 3 + i / 8) % 8 + 1];
    made := now() - make_interval(days => 1 + (i * 37) % 168, hours => i % 9);
    if s in ('submitted', 'received') then made := now() - make_interval(days => i % 5, hours => 2 + i % 7); end if;
    dept := case when s not in ('submitted', 'received') then (select id from public.departments where code = depts[k]) end;
    insert into public.complaints (reference, category, ward_number, location, description, contact_name, contact_phone,
      status, priority, department_id, resolution_details, resolved_at, closed_at, is_demo, created_at, consent_at)
    values ('RLM-DEMO-' || lpad((i + 1)::text, 4, '0'), cats[k], (i * 7) % 45 + 1, 'Demonstration address, ' || places[i % 8 + 1], texts[k],
      'Demo Resident ' || (i + 1), '0000000' || lpad((i + 1)::text, 3, '0'), s,
      (array['normal', 'normal', 'high', 'low', 'urgent', 'normal'])[i % 6 + 1]::public.complaint_priority, dept,
      case when s in ('resolved', 'closed') then 'Demonstration resolution: the team attended to the fault and confirmed that it was repaired.' end,
      case when s in ('resolved', 'closed') then made + make_interval(days => 1 + i % 8, hours => 5) end,
      case when s = 'closed' then made + make_interval(days => 3 + i % 8) end, true, made, made)
    returning id into cid;
    -- Rebuild a believable history for the timeline.
    update public.complaint_events set status = 'submitted' where complaint_id = cid;
    foreach step in array array['received', 'assigned', 'in_progress', 'resolved', 'closed']::public.complaint_status[] loop
      exit when step > s;
      insert into public.complaint_events (complaint_id, status, created_at)
      values (cid, step, made + make_interval(hours => array_position(array['received', 'assigned', 'in_progress', 'resolved', 'closed']::public.complaint_status[], step) * 5));
    end loop;
  end loop;
end $$;
truncate public.audit_logs restart identity;
