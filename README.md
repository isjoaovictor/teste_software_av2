# Aula_Agente_IA

Projeto de agente de IA com backend em Node.js/Express, frontend em React/Vite e integracao com a API da Groq.

## Como subir o projeto

1. Instale as dependencias do backend na raiz do projeto:

```bash
npm install
```

2. Configure a chave da Groq no arquivo `.env` da raiz:

```env
GROQ_API_KEY=sua_chave_aqui
PORT=3001
```

3. Inicie o backend:

```bash
npm start
```

4. Em outro terminal, entre no frontend e instale as dependencias:

```bash
cd front/agente
npm install
```

5. Inicie o frontend:

```bash
npm run dev
```

6. Abra o endereco mostrado pelo Vite no navegador.

## O que esta implementado

- Endpoint `POST /chat` com memoria de sessao.
- Integracao com Groq via `GROQ_API_KEY`.
- Tools do agente: `getTime` e `calculate`.
- Suite inicial de testes com Jest e Supertest.

## Testes

Execute os testes do backend com:

```bash
npm test
```

Os testes atuais validam as tools do agente e a rota `/chat` com mock da chamada externa para nao depender de chave real durante a execucao local.

## Observacao sobre a chave da API

A chave nao deve ser commitada no repositorio. O projeto espera que ela seja informada no `.env` local antes de iniciar o backend.