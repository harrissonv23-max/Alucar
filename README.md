# AluCar

Projeto Node.js + Express + Handlebars pronto para deploy no **Vercel** com a aplicação na **raiz do repositório**.

## Requisitos

- Node.js 22.x

## Rodando localmente

```bash
npm install
npm run dev
```

A aplicação sobe por padrão em `http://localhost:3000`.

## Deploy no Vercel via GitHub

1. Faça push deste projeto para um repositório no GitHub (raiz do repo já pronta).
2. No Vercel, clique em **Add New Project**.
3. Importe o repositório.
4. Em **Framework Preset**, selecione **Other** (ou deixe auto-detect).
5. Build/Output podem ficar padrão, pois o projeto usa `vercel.json`.
6. Clique em **Deploy**.

## Arquivos de deploy

- `vercel.json`: define build Node e roteamento para `app.js`.
- `app.js`: exporta `app` para ambiente serverless e mantém execução local com `node app.js`.
- `package.json`: define engine Node `22.x`.

## Observação

Em produção (Vercel), a porta é gerenciada pela plataforma.
Localmente, você pode sobrescrever porta com variável de ambiente:

```bash
PORT=3001 npm start
```

No Windows (cmd):

```cmd
set PORT=3001 && npm start
```
