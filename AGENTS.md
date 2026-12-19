# AGENTS.md

Instruções para agentes de IA (Claude Code, OpenAI Codex, Google Antigravity) que trabalham neste repositório.

## O que é este repositório

Site institucional da Nerdium Labs: SPA em React 18 + Vite 4 + Tailwind CSS 3, com componentes Radix UI e rotas em `react-router-dom`. Usa Supabase como backend (catálogo de produtos e área administrativa).

```text
src/
├── main.jsx          # ponto de entrada; cria o cliente Supabase
├── App.jsx           # rotas
├── pages/            # Home, Produtos, Sobre, Contato, Admin
├── components/       # componentes (ui/ = primitivos, admin/ = área administrativa)
├── data/             # dados estáticos
└── lib/              # contexto do Supabase e utilitários
public/               # arquivos estáticos (inclui .htaccess de SPA)
```

## Como rodar

- Node.js: o `.nvmrc` pede 20.19.1; o Node 22 também funciona.
- Instalar: `npm ci`
- Configuração: copie `.env.example` para `.env.local` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` (necessárias para o site carregar dados; o build passa sem elas).
- Desenvolvimento: `npm run dev`
- Build: `npm run build` (gera `dist/`)
- Pré-visualizar o build: `npm run preview`

## Verificação antes de abrir PR

Não há testes automatizados. O mínimo é:

```bash
npm ci
npm run build   # precisa terminar sem erro
```

O ESLint está nas dependências, mas o projeto ainda não tem configuração; não há lint obrigatório.

## Convenções

- Componentes em `.jsx`, um por arquivo: páginas e componentes de domínio em PascalCase; primitivos de UI (padrão shadcn) em minúsculas em `src/components/ui/`.
- Estilo com classes do Tailwind; `clsx`/`tailwind-merge` para compor classes.
- Textos da interface em português do Brasil.
- Não adicione novas URLs, chaves ou credenciais fixas no código; use variáveis de ambiente do Vite (`VITE_*`).
- Repositório público: nada de dados pessoais, credenciais ou informações internas em código, commits ou PRs.

## Regras para agentes

- Trabalhe em branch própria com o prefixo do agente (`claude/`, `codex/`, `antigravity/`), nunca na `main`.
- Toda mudança entra por PR; rode a verificação acima antes de abrir.
- Nunca commite segredos, tokens ou dados pessoais.
- Um agente não mexe na branch de outro.
