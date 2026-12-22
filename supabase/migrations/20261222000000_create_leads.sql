-- Pedidos de contacto e orçamento do site.
-- RLS ativo e sem políticas: só a service role (usada em /api/orcamento) lê e escreve.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  origem text not null check (origem in ('contacto', 'orcamento')),
  nome text not null,
  email text,
  telefone text,
  plano_key text,
  addons text[] not null default '{}',
  mensagem text,
  constraint leads_contacto_obrigatorio check (email is not null or telefone is not null)
);

alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
grant select, insert, update, delete on public.leads to service_role;
