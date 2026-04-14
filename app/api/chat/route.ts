// ============================================================
// API Route: /api/chat
// Recebe o histórico de mensagens e retorna a resposta do Claude
// Usa streaming para melhor experiência do utilizador
// ============================================================

import { NextRequest } from "next/server";
import { anthropic, CLAUDE_MODEL, MAX_TOKENS } from "@/lib/anthropic";
import { getClientConfig, buildSystemPrompt } from "@/lib/config";
import type { ChatMessage } from "@/types";

// Força o runtime Node.js (necessário para ligações externas estáveis na Vercel)
export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages } = body as { messages: ChatMessage[] };

    // Valida que há mensagens
    if (!messages || messages.length === 0) {
      return Response.json(
        { error: "Nenhuma mensagem recebida." },
        { status: 400 }
      );
    }

    // Carrega a config do cliente deste deploy
    const config = getClientConfig();

    // Constrói o system prompt com FAQ e instruções
    const systemPrompt = buildSystemPrompt(config);

    // Formata as mensagens para o formato Anthropic
    const anthropicMessages = messages.map((msg) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content,
    }));

    // Cria stream de resposta do Claude
    const stream = await anthropic.messages.stream({
      model: CLAUDE_MODEL,
      max_tokens: MAX_TOKENS,
      system: systemPrompt,
      messages: anthropicMessages,
    });

    // Cria um ReadableStream para enviar ao cliente via SSE
    const readableStream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();

        try {
          for await (const event of stream) {
            // Envia apenas os deltas de texto
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              const chunk = JSON.stringify({ text: event.delta.text }) + "\n";
              controller.enqueue(encoder.encode(chunk));
            }
          }

          // Sinaliza o fim do stream
          controller.enqueue(encoder.encode(JSON.stringify({ done: true }) + "\n"));
          controller.close();
        } catch (streamError) {
          // Envia o erro como chunk JSON e fecha graciosamente
          // (não usar controller.error() — causa "failed to pipe response" no Next.js)
          const errMsg = streamError instanceof Error ? streamError.message : String(streamError);
          console.error("[/api/chat] Erro no stream:", errMsg);
          try {
            controller.enqueue(encoder.encode(JSON.stringify({ error: true, detail: errMsg }) + "\n"));
          } catch {}
          controller.close();
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("[/api/chat] Erro:", error);
    return Response.json(
      { error: "Erro interno ao processar a mensagem." },
      { status: 500 }
    );
  }
}
