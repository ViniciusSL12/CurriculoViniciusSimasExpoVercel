# Curriculo Vinicius Simas

App mobile de curriculo/portfolio feito com React Native + Expo Router. Os dados sao consumidos de uma API publicada na Vercel, que consulta um banco PostgreSQL no Neon.

## Tecnologias

- React Native + Expo SDK
- Expo Router
- TypeScript
- Node.js
- Neon PostgreSQL
- AsyncStorage para persistencia do tema
- Expo Linear Gradient
- Expo Google Fonts Space Grotesk

## Rodar o projeto

1. Instale dependencias:

```bash
npm install
```

2. Crie o arquivo `.env` usando `.env.example` como base:

```bash
DATABASE_URL=postgresql://USER:PASSWORD@HOST.neon.tech/DBNAME?sslmode=require
PORT=3001
HOST=0.0.0.0

EXPO_PUBLIC_RESUME_API_URL=https://curriculo-express-livid.vercel.app/api/profile
```

3. Rode o app:

```bash
npm run start:lan
```

Como a API esta na Vercel, nao precisa deixar `npm run api` rodando para o app carregar os dados no celular.

Se o modo LAN nao abrir o QR code no celular, tente:

```bash
npm run start:tunnel
```

## Estrutura do Neon

O arquivo `server/schema.sql` cria as tabelas abaixo.

### resume_profile

- name
- title
- location
- email
- linkedin_url
- summary
- updated_at

### resume_skill_group

- title
- items
- display_order

### resume_academic_experience

- course
- institution
- period
- status
- details
- display_order

### resume_professional_experience

- role
- company
- period
- location
- highlights
- display_order

### resume_project

- title
- context
- year
- description
- tech
- links
- display_order

Exemplo de `links`:

```json
[
  { "label": "GitHub", "url": "https://github.com/seu-projeto" },
  { "label": "Demo", "url": "https://seu-site.com" }
]
```

### resume_certification

- course
- institution
- period
- details
- display_order

## Funcionalidade extra

- Tema claro/escuro com toggle e persistencia local.

## Publicar no Expo

```bash
npx expo login
npx expo publish
```

Apos publicar, o Expo vai gerar o link/QR code para o Expo Go.
