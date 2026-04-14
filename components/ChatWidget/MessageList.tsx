"use client";

// ============================================================
// Lista de mensagens do chat
// Renderiza mensagens do utilizador e do bot com estilos distintos
// ============================================================

import React, { useEffect, useRef } from "react";
import type { ChatMessage, ClientConfig } from "@/types";

interface MessageListProps {
  messages: ChatMessage[];
  isLoading: boolean;
  config: ClientConfig;
}

export function MessageList({ messages, isLoading, config }: MessageListProps) {
  // Referência para fazer scroll automático para a última mensagem
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Remove marcadores internos do texto antes de mostrar ao utilizador
  function cleanMessage(text: string): string {
    return text
      .replace(/\[AGENDAR\]/g, "")
      .replace(/\[ESCALAR\]/g, "")
      .trim();
  }

  return (
    <div
      className="message-list"
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "12px 16px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        fontFamily: config.fontFamily,
      }}
    >
      {messages.map((msg, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
          }}
        >
          <div
            style={{
              maxWidth: "80%",
              padding: "10px 14px",
              borderRadius:
                msg.role === "user"
                  ? "18px 18px 4px 18px"
                  : "18px 18px 18px 4px",
              backgroundColor:
                msg.role === "user" ? config.primaryColor : "#F1F1F1",
              color: msg.role === "user" ? "white" : "#333",
              fontSize: "14px",
              lineHeight: "1.5",
              wordBreak: "break-word",
              whiteSpace: "pre-wrap",
            }}
          >
            {cleanMessage(msg.content)}
          </div>
        </div>
      ))}

      {/* Indicador de carregamento (bot a escrever) */}
      {isLoading && (
        <div style={{ display: "flex", justifyContent: "flex-start" }}>
          <div
            style={{
              padding: "10px 16px",
              borderRadius: "18px 18px 18px 4px",
              backgroundColor: "#F1F1F1",
              display: "flex",
              gap: "4px",
              alignItems: "center",
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  backgroundColor: config.primaryColor,
                  opacity: 0.6,
                  animation: "typing-dot 1.2s ease-in-out infinite",
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
            <style>{`
              @keyframes typing-dot {
                0%, 100% { transform: translateY(0); opacity: 0.4; }
                50% { transform: translateY(-4px); opacity: 1; }
              }
            `}</style>
          </div>
        </div>
      )}

      {/* Âncora de scroll */}
      <div ref={bottomRef} />
    </div>
  );
}
