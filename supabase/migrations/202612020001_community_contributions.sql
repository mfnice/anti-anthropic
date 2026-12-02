begin;

alter table public.comments
  add column if not exists category text check (category in ('account', 'refusal', 'data', 'commercial')),
  add column if not exists occurred_when text check (char_length(occurred_when) <= 80),
  add column if not exists tool_version text check (char_length(tool_version) <= 100),
  add column if not exists evidence_note text check (char_length(evidence_note) <= 600);

create table if not exists public.thread_posts (
  id bigint generated always as identity primary key,
  thread_id text not null,
  kind text not null check (kind in ('source', 'correction', 'experience')),
  nickname text not null check (char_length(nickname) between 1 and 20),
  message text not null check (char_length(message) between 1 and 1000),
  source_url text check (char_length(source_url) <= 2048 and source_url ~ '^https?://'),
  created_at timestamptz not null default now(),
  constraint thread_source_required check (kind <> 'source' or source_url is not null)
);

create index if not exists thread_posts_entry_idx on public.thread_posts (thread_id, id desc);
alter table public.thread_posts enable row level security;
grant select, insert on public.thread_posts to service_role;
grant usage on sequence public.thread_posts_id_seq to service_role;

commit;
