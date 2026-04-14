"use client";

// ============================================================
// Componente principal ChatWidget
// Gere o estado aberto/fechado e posicionamento na página
// ============================================================

import React, { useState, useEffect } from "react";
import { ChatBubble } from "./ChatBubble";
import { ChatWindow } from "./ChatWindow";
import type { ClientConfig } from "@/types";

interface ChatWidgetProps {
  config: ClientConfig;
}

export function ChatWidget({ config }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true); // 1 mensagem de boas-vindas não lida

  const isRight = config.widgetPosition !== "bottom-left";

  // Marca como lido quando o chat abre
  useEffect(() => {
    if (isOpen) setHasUnread(false);
  }, [isOpen]);

  // Posição do widget
  const position: React.CSSProperties = {
    position: "fixed",
    bottom: "24px",
    ...(isRight ? { right: "24px" } : { left: "24px" }),
    zIndex: 999999,
    display: "flex",
    flexDirection: "column",
    alignItems: isRight ? "flex-end" : "flex-start",
    gap: "12px",
    fontFamily: config.fontFamily,
  };

  return (
    <div id="chatbot-widget-root" style={position}>
      {/* Janela do chat — animada ao entrar/sair */}
      <div
        style={{
          transformOrigin: isRight ? "bottom right" : "bottom left",
          transition: "transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.2s ease",
          transform: isOpen ? "scale(1)" : "scale(0.85)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
        }}
      >
        {isOpen && (
          <ChatWindow config={config} onClose={() => setIsOpen(false)} />
        )}
      </div>

      {/* Botão flutuante */}
      <ChatBubble
        config={config}
        isOpen={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        unreadCount={hasUnread ? 1 : 0}
      />
    </div>
  );
}
