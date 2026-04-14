// ============================================================
// Cliente Anthropic — instância partilhada para toda a app
// Usa a variável de ambiente ANTHROPIC_API_KEY
// ============================================================

import Anthropic from "@anthropic-ai/sdk";

// Cria uma única instância do cliente (padrão singleton)
// O fetch personalizado contorna o cache do Next.js 16 que quebra o streaming
export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
  fetch: (url, init) => fetch(url as string, { ...init, cache: "no-store" }),
});

// Modelo a usar — claude-sonnet-4-5 é o mais equilibrado em custo/qualidade
export const CLAUDE_MODEL = "claude-sonnet-4-5";

// Número máximo de tokens na resposta do Claude
export const MAX_TOKENS = 1024;
