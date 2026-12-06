-- Processo seletivo — Supabase (plano gratuito)
-- Execute no SQL Editor do projeto Supabase.
create table if not exists public.attempts (
  id uuid primary key default gen_random_uuid(),
  candidate_name text not null,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  status text not null default 'em_andamento' check (status in ('concluido','interrompido','em_andamento')),
  points integer,
  results jsonb not null default '[]'::jsonb,
  last_option integer,
  email_status text not null default 'pendente' check (email_status in ('pendente','enviado','falhou')),
  email_error text,
  email_attempts integer not null default 0,
  email_updated_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.attempts enable row level security;
drop policy if exists "anon insert attempts" on public.attempts;
create policy "anon insert attempts" on public.attempts for insert to anon with check (true);
drop policy if exists "anon select attempts" on public.attempts;
create policy "anon select attempts" on public.attempts for select to anon using (true);
drop policy if exists "anon update attempts" on public.attempts;
create policy "anon update attempts" on public.attempts for update to anon using (true) with check (true);

drop policy if exists "anon delete attempts" on public.attempts;
create policy "anon delete attempts" on public.attempts for delete to anon using (true);


