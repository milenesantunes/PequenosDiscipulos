# Pequenos Discípulos

Aplicativo educativo cristão desenvolvido para crianças de 4 a 8 anos, com o objetivo de ensinar histórias e valores bíblicos de maneira simples, lúdica e interativa.

## Funcionalidades

- Cadastro e seleção de perfis infantis.
- Histórias bíblicas.
- Quiz com perguntas sobre a Bíblia.
- Versículos do dia com explicações adaptadas para crianças.
- Interface infantil e ilustrada.

## Tecnologias utilizadas

### Frontend
- React Native
- TypeScript
- Expo
- AsyncStorage

### Backend
- Node.js
- Express
- SQLite
- Better-SQLite3

## Organização do projeto

```text
PequenosDiscipulos/
├── assets/
├── backend/
│   ├── src/
│   │   ├── banco/
│   │   ├── controllers/
│   │   ├── data/
│   │   ├── errors/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
├── App.tsx
├── api.ts
├── app.json
└── package.json
```

## Como executar o projeto

### 1. Backend

Abra o terminal na pasta do projeto e execute:

```bash
cd backend
npm install
npm run dev
```

O servidor será iniciado na porta 3000.

Para verificar se a API está funcionando, acesse:

http://localhost:3000

### 2. Aplicativo

Em outro terminal, na pasta principal do projeto, execute:

```bash
npm install
npx expo start
```

Utilize o aplicativo Expo Go para visualizar o projeto em um dispositivo móvel, lendo o QR Code apresentado no terminal.

## Rotas da API

A API disponibiliza operações CRUD para histórias e versículos.

### Histórias

| Método | Rota | Descrição |
|---|---|---|
| GET | /historias | Lista as histórias |
| GET | /historias/:id | Busca uma história |
| POST | /historias | Cadastra uma história |
| PATCH | /historias/:id | Atualiza uma história |
| DELETE | /historias/:id | Exclui uma história |

### Versículos

| Método | Rota | Descrição |
|---|---|---|
| GET | /versiculos | Lista os versículos |
| GET | /versiculos/:id | Busca um versículo |
| POST | /versiculos | Cadastra um versículo |
| PATCH | /versiculos/:id | Atualiza um versículo |
| DELETE | /versiculos/:id | Exclui um versículo |

## Banco de dados

O projeto utiliza SQLite para armazenar histórias, versículos e perguntas do quiz.

A estrutura das tabelas é criada automaticamente na inicialização do banco de dados.

## Decisões técnicas

O React Native com Expo foi escolhido para facilitar o desenvolvimento de um aplicativo multiplataforma.

O TypeScript contribui para a organização e identificação de erros no código.

O Node.js com Express foi utilizado para desenvolver a API, enquanto o SQLite foi escolhido como banco de dados pela simplicidade e facilidade de integração.

## Objetivo do projeto

O Pequenos Discípulos busca tornar o aprendizado bíblico mais acessível e divertido para crianças, incentivando o contato com histórias, ensinamentos e valores cristãos desde a infância.