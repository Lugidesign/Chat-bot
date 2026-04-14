// ============================================================
// Carregador de configuração do cliente
// Lê o ficheiro client.config.json e valida os campos
// ============================================================

import type { ClientConfig } from "@/types";
import rawConfig from "@/config/client_config_luigidesign.json";

// Retorna a config do cliente — num deploy por cliente, há sempre apenas uma config
export function getClientConfig(): ClientConfig {
  return rawConfig as ClientConfig;
}

// Formata o FAQ como texto para incluir no system prompt do Claude
export function formatFAQForPrompt(config: ClientConfig): string {
  if (!config.faq || config.faq.length === 0) return "";

  const lines = config.faq
    .map((item, i) => `${i + 1}. P: ${item.question}\n   R: ${item.answer}`)
    .join("\n\n");

  return `\n\n## FAQ da Empresa\n${lines}`;
}

// Constrói o system prompt completo para o Claude
export function buildSystemPrompt(config: ClientConfig): string {
  const toneMap: Record<string, string> = {
    formal: "Usa um tom formal e profissional.",
    amigável: "Usa um tom amigável, caloroso e acessível.",
    técnico: "Usa um tom técnico e preciso, com detalhe nas respostas.",
    divertido: "Usa um tom divertido, descontraído e com algum humor.",
  };

  const faqSection = formatFAQForPrompt(config);
  const today = new Date().toLocaleDateString("pt-PT", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const toneInstruction = toneMap[config.tone] ?? `Usa um tom ${config.tone}.`;

  return `És o assistente virtual da empresa "${config.companyName}".
Chamas-te ${config.characterName}.
${toneInstruction}

## Instruções Específicas
${config.systemPrompt}

## Regras Obrigatórias
- Deteta o idioma da mensagem do utilizador e responde SEMPRE nesse idioma.
- Nunca inventes informações. Se não souberes algo, usa o marcador [ESCALAR].
- Quando o utilizador quiser marcar uma consulta, reunião ou agendamento, responde com o marcador [AGENDAR].
- Quando não souberes responder a algo, inclui [ESCALAR] na tua resposta: "${config.fallbackMessage}"
- Não respondas a perguntas fora do âmbito da empresa.
- Data de hoje: ${today}
${faqSection}`;
}
