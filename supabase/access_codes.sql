-- Run this once in the Supabase SQL editor for your project.
-- Table of access codes that gate the private Job Assistant tool.

create table if not exists access_codes (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  label text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Row Level Security is enabled with NO policies attached below.
-- That means the table is completely unreadable/unwritable through the
-- public anon key — only the service_role key (used server-side only,
-- from src/lib/supabaseAdmin.ts) can read or write it.
alter table access_codes enable row level security;

-- Add your own code(s) here, then run this file. Replace the placeholder
-- values below — don't commit real codes to git.
-- insert into access_codes (code, label) values ('your-code-here', 'primary');
-- insert into access_codes (code, label) values ('backup-code-here', 'backup');

-- To revoke a code later without deleting history:
-- update access_codes set active = false where code = 'your-code-here';
