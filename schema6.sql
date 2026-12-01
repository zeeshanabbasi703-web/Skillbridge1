-- Run ONCE in Supabase > SQL Editor (after schema.sql ... schema5.sql).
-- More details for live classes: instructor, length, Zoom meeting ID and passcode.
alter table live_classes add column if not exists instructor text default '';
alter table live_classes add column if not exists duration_min int default 60;
alter table live_classes add column if not exists zoom_id text default '';
alter table live_classes add column if not exists passcode text default '';

-- One sample class so you can see the new Live classes page (edit or delete it in Admin > live classes).
insert into live_classes (course_id, title, starts_at, link, notes, instructor, duration_min)
values (null, 'Sample class: welcome session', now() + interval '2 days', '', 'This is a sample. Open Admin > live classes to edit or delete it and add your Zoom link.', 'SkillBridge Team', 45);
