"use client";

// ============================================================
// Janela principal do chat
// Orquestra: cabeçalho, personagem, mensagens, input, agendamento
// Gere o histórico de mensagens e chamadas ao Claude via streaming
// ============================================================

import React, { useState, useCallback } from "react";
import { AnimatedCharacter } from "./AnimatedCharacter";
import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";
import { AppointmentForm } from "./AppointmentForm";
import type { ChatMessage, ClientConfig, WidgetView } from "@/types";

interface ChatWindowProps {
  config: ClientConfig;
  onClose: () => void;
}

export function ChatWindow({ config, onClose }: ChatWindowProps) {
  // Histórico de mensagens da sessão
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: config.welcomeMessage,
      timestamp: new Date(),
    },
  ]);

  // Estado do bot: idle, talking, thinking
  const [botState, setBotState] = useState<"idle" | "talking" | "thinking">("idle");
  const [isLoading, setIsLoading] = useState(false);
  const [view, setView] = useState<WidgetView>("chat");

  // Função principal: envia mensagem ao Claude e processa o stream
  const sendMessage = useCallback(async (content: string) => {
    if (isLoading) return;

    // Adiciona mensagem do utilizador ao histórico
    const userMessage: ChatMessage = { role: "user", content, timestamp: new Date() };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsLoading(true);
    setBotState("thinking");

    // Mensagem placeholder do bot (será preenchida pelo stream)
    const assistantMessage: ChatMessage = {
      role: "assistant",
      content: "",
      timestamp: new Date(),
    };
    setMessages([...updatedMessages, assistantMessage]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!res.ok || !res.body) {
        throw new Error("Erro na resposta do servidor");
      }

      // Processa o stream linha a linha
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let fullText = "";
      setBotState("talking");

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n").filter(Boolean);

        for (const line of lines) {
          try {
            const parsed = JSON.parse(line);
            if (parsed.text) {
              fullText += parsed.text;
              // Atualiza a última mensagem em tempo real
              setMessages((prev) => {
                const copy = [...prev];
                copy[copy.length - 1] = { ...assistantMessage, content: fullText };
                return copy;
              });
            }
            if (parsed.error) {
              throw new Error("Erro na API");
            }
          } catch (parseErr: unknown) {
            // Se for o nosso erro de API, propaga — senão ignora linha inválida
            if (parseErr instanceof Error && parseErr.message === "Erro na API") {
              throw parseErr;
            }
          }
        }
      }

      // Verifica marcadores de ação na resposta completa
      if (fullText.includes("[AGENDAR]")) {
        setTimeout(() => setView("appointment"), 800);
      } else if (fullText.includes("[ESCALAR]")) {
        setView("escalate");
      }
    } catch (err) {
      console.error("[ChatWindow] Erro ao enviar mensagem:", err);
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = {
          role: "assistant",
          content: "Desculpa, ocorreu um erro. Tenta novamente.",
        };
        return copy;
      });
    } finally {
      setIsLoading(false);
      setBotState("idle");
    }
  }, [messages, isLoading]);

  // Quando agendamento é confirmado com sucesso
  function handleAppointmentSuccess(confirmMsg: string) {
    setView("chat");
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: `✅ ${confirmMsg}`, timestamp: new Date() },
    ]);
  }

  return (
    <div
      style={{
        width: "360px",
        height: "560px",
        borderRadius: "20px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
        backgroundColor: config.backgroundColor,
        fontFamily: config.fontFamily,
        border: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      {/* === CABEÇALHO === */}
      <div
        style={{
          backgroundColor: config.primaryColor,
          padding: "16px 16px 12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <AnimatedCharacter
            primaryColor={config.primaryColor}
            name={config.characterName}
            state={botState}
            size={48}
          />
          <div>
            <p style={{ margin: 0, color: "white", fontWeight: 700, fontSize: "15px" }}>
              {config.characterName}
            </p>
            <p style={{ margin: 0, color: "rgba(255,255,255,0.75)", fontSize: "12px" }}>
              {isLoading ? "A escrever..." : "Online"}
            </p>
          </div>
        </div>

        {/* Logo do cliente + botão fechar */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {config.logoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={config.logoUrl}
              alt={config.companyName}
              style={{ height: "28px", objectFit: "contain", opacity: 0.9 }}
            />
          )}
          <button
            onClick={onClose}
            aria-label="Fechar chat"
            style={{
              background: "rgba(255,255,255,0.2)",
              border: "none",
              borderRadius: "50%",
              width: "28px",
              height: "28px",
              color: "white",
              cursor: "pointer",
              fontSize: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            ×
          </button>
        </div>
      </div>

      {/* === CONTEÚDO PRINCIPAL === */}
      {view === "chat" && (
        <>
          <MessageList messages={messages} isLoading={isLoading} config={config} />
          <MessageInput onSend={sendMessage} isLoading={isLoading} config={config} />
        </>
      )}

      {view === "appointment" && (
        <AppointmentForm
          config={config}
          onClose={() => setView("chat")}
          onSuccess={handleAppointmentSuccess}
        />
      )}

      {/* Vista de escalamento para humano */}
      {view === "escalate" && (
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            textAlign: "center",
            gap: "16px",
          }}
        >
          <div style={{ fontSize: "48px" }}>👋</div>
          <p style={{ margin: 0, fontWeight: 700, fontSize: "16px", color: "#333" }}>
            Falar com a nossa equipa
          </p>
          <p style={{ margin: 0, fontSize: "13px", color: "#666", lineHeight: 1.6 }}>
            {config.fallbackMessage}
          </p>
          <a
            href={config.humanContactLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "block",
              padding: "12px 24px",
              backgroundColor: config.primaryColor,
              color: "white",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "14px",
            }}
          >
            {config.humanContactLabel}
          </a>
          <button
            onClick={() => setView("chat")}
            style={{
              background: "none",
              border: "none",
              color: "#888",
              fontSize: "13px",
              cursor: "pointer",
              textDecoration: "underline",
            }}
          >
            ← Voltar ao chat
          </button>
        </div>
      )}
    </div>
  );
}
