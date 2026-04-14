"use client";

// ============================================================
// Campo de input do chat
// Suporta envio por Enter (Shift+Enter para nova linha)
// ============================================================

import React, { useState, useRef, KeyboardEvent } from "react";
import type { ClientConfig } from "@/types";

interface MessageInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  config: ClientConfig;
  placeholder?: string;
}

export function MessageInput({
  onSend,
  isLoading,
  config,
  placeholder = "Escreve uma mensagem...",
}: MessageInputProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function handleSend() {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;

    onSend(trimmed);
    setValue("");

    // Reset altura do textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter envia, Shift+Enter faz nova linha
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function handleInput() {
    const el = textareaRef.current;
    if (!el) return;
    // Ajusta altura automática do textarea
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: "8px",
        padding: "12px 16px",
        borderTop: "1px solid #EBEBEB",
        backgroundColor: config.backgroundColor,
        fontFamily: config.fontFamily,
      }}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onInput={handleInput}
        placeholder={placeholder}
        disabled={isLoading}
        rows={1}
        style={{
          flex: 1,
          resize: "none",
          border: "1px solid #E0E0E0",
          borderRadius: "20px",
          padding: "10px 16px",
          fontSize: "14px",
          fontFamily: config.fontFamily,
          outline: "none",
          lineHeight: "1.4",
          maxHeight: "120px",
          overflowY: "auto",
          backgroundColor: isLoading ? "#F9F9F9" : "white",
          color: "#333",
          transition: "border-color 0.2s",
        }}
        onFocus={(e) => (e.target.style.borderColor = config.primaryColor)}
        onBlur={(e) => (e.target.style.borderColor = "#E0E0E0")}
      />

      {/* Botão de enviar */}
      <button
        onClick={handleSend}
        disabled={isLoading || !value.trim()}
        aria-label="Enviar mensagem"
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          border: "none",
          backgroundColor:
            isLoading || !value.trim()
              ? "#E0E0E0"
              : config.primaryColor,
          color: "white",
          cursor: isLoading || !value.trim() ? "not-allowed" : "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          transition: "background-color 0.2s, transform 0.1s",
        }}
        onMouseDown={(e) => {
          if (!isLoading && value.trim()) {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.92)";
          }
        }}
        onMouseUp={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
        }}
      >
        {/* Ícone de enviar (seta) */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
        </svg>
      </button>
    </div>
  );
}
