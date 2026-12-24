# clone-tabnews-ia

## Sobre o Projeto

Implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev) utilizando agentes de IA.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Library:** React
- **Styling:** Vanilla CSS

## Regras de Testes e Rotas

- **Toda rota precisa de um teste E2E acessando o servidor e o banco de verdade.**

## GitHub Flow

- Todo desenvolvimento deve seguir o **GitHub Flow**:
  1. Sempre partir de uma branch `main` atualizada (`git pull origin main`).
  2. Criar uma branch dedicada para a funcionalidade/correção.
  3. Fazer commits claros e descritivos.
  4. Abrir um Pull Request (PR) para a `main`.
  5. Após o merge do PR, apagar a branch local e remota.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
