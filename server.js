const express = require("express");

const app = express();

app.disable("x-powered-by");
app.use(express.json());

function basePayload(req) {
  return {
    requestId: req.get("x-request-id") ?? null,
    timestamp: new Date().toISOString(),
    method: req.method,
    path: req.originalUrl,
    userAgent: req.get("user-agent") ?? null,
  };
}

app.get("/error-500", (req, res) => {
  res.status(500).json({
    ...basePayload(req),
    ok: false,
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "Erro interno simulado para testes de resiliência.",
      details: {
        reason: "Simulação intencional de falha para validar circuit breaker/retry/fallback.",
        hint: "Use este endpoint para validar backoff, limites de tentativas e abertura do circuito.",
      },
    },
  });
});

app.get("/error-404", (req, res) => {
  res.status(404).json({
    ...basePayload(req),
    ok: false,
    error: {
      code: "NOT_FOUND",
      message: "Recurso não encontrado (404) simulado.",
      details: {
        reason: "Endpoint de 404 fixo para testes de tratamento de erros de cliente.",
        hint: "Use este endpoint para validar fallback e mapeamento de erros (4xx).",
      },
    },
  });
});

app.get("/sucess-200", (req, res) => {
  res.status(200).json({
    ...basePayload(req),
    ok: true,
    message: "Sucesso (200) para testes de fluxo saudável.",
    data: {
      service: "api-test-server",
      version: "1.0.0",
      note: "Use este endpoint como baseline para comparar latência/erros.",
    },
  });
});

// Fallback para outras rotas (útil em testes, mas não conta como um dos 3 endpoints pedidos)
app.use((req, res) => {
  res.status(404).json({
    ...basePayload(req),
    ok: false,
    error: {
      code: "NOT_FOUND",
      message: "Rota não encontrada.",
      details: {
        hint: "Use /error-404 para um 404 determinístico ou /sucess-200 para sucesso.",
      },
    },
  });
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Servidor rodando em http://localhost:${port}`);
});

