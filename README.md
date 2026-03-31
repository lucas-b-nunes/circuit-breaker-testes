# API Test Server

Servidor simples para testar tratamento de erros (circuit breaker, retry, fallback, etc.).

## Requisitos

- Node.js 18+ (recomendado)

## Instalação

No diretório do projeto:

```bash
npm install
```

## Executar

Modo normal:

```bash
npm start
```

Modo desenvolvimento (Node com watch):

```bash
npm run dev
```

O servidor sobe por padrão em `http://localhost:3000` (ou na porta definida em `PORT`).

## Endpoints

- `GET /error-500` → retorna **HTTP 500** com JSON de erro
- `GET /error-404` → retorna **HTTP 404** com JSON de erro
- `GET /sucess-200` → retorna **HTTP 200** com JSON de sucesso

## Exemplos rápidos (curl)

```bash
curl -i http://localhost:3000/error-500
curl -i http://localhost:3000/error-404
curl -i http://localhost:3000/sucess-200
```

