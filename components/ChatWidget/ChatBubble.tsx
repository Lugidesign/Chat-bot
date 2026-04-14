"use client";

// ============================================================
// Botão flutuante do chat (bubble)
// Fica fixo no canto da página, abre/fecha o ChatWindow
// ============================================================

import React from "react";
import type { ClientConfig } from "@/types";

interface ChatBubbleProps {
  config: ClientConfig;
  isOpen: boolean;
  onClick: () => void;
  unreadCount?: number;
}

export function ChatBubble({
  config,
  isOpen,
  onClick,
  unreadCount = 0,
}: ChatBubbleProps) {
  const isRight = config.widgetPosition === "bottom-right";

  return (
    <button
      onClick={onClick}
      aria-label={isOpen ? "Fechar chat" : "Abrir chat"}
      style={{
        width: "60px",
        height: "60px",
        borderRadius: "50%",
        backgroundColor: config.primaryColor,
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 20px rgba(0,0,0,0.22)",
        position: "relative",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        transform: isOpen ? "scale(0.92)" : "scale(1)",
      }}
      onMouseEnter={(e) => {
        if (!isOpen) (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.08)";
      }}
      onMouseLeave={(e) => {
        if (!isOpen) (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
      }}
    >
      {/* Ícone: alterna entre chat e X */}
      <div
        style={{
          transition: "transform 0.25s ease, opacity 0.2s ease",
          transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {isOpen ? (
          // Ícone X (fechar)
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        ) : (
          // Ícone de chat
          <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
          </svg>
        )}
      </div>

      {/* Badge de mensagens não lidas */}
      {!isOpen && unreadCount > 0 && (
        <div
          style={{
            position: "absolute",
            top: "-2px",
            right: isRight ? "-2px" : undefined,
            left: !isRight ? "-2px" : undefined,
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            backgroundColor: "#E53E3E",
            color: "white",
            fontSize: "11px",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid white",
          }}
        >
          {unreadCount > 9 ? "9+" : unreadCount}
        </div>
      )}
    </button>
  );
}
