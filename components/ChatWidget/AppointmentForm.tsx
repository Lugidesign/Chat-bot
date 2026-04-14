"use client";

// ============================================================
// Formulário de agendamento
// Recolhe nome, email, telefone, data, hora e observações
// Envia para /api/appointment e mostra confirmação
// ============================================================

import React, { useState } from "react";
import type { ClientConfig, AppointmentRequest } from "@/types";

interface AppointmentFormProps {
  config: ClientConfig;
  onClose: () => void;       // Voltar ao chat
  onSuccess: (msg: string) => void; // Mensagem de confirmação para o chat
}

export function AppointmentForm({ config, onClose, onSuccess }: AppointmentFormProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    barber: "",
    date: "",
    time: "",
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Data mínima: hoje
  const today = new Date().toISOString().split("T")[0];

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const payload: AppointmentRequest = {
        clientId: config.clientId,
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        barber: form.barber || undefined,
        date: form.date,
        time: form.time,
        notes: form.notes || undefined,
      };

      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Erro ao agendar. Tenta novamente.");
        return;
      }

      // Sucesso — passa mensagem de confirmação para o chat
      onSuccess(data.message);
    } catch {
      setError("Erro de ligação. Verifica a tua internet e tenta novamente.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "9px 12px",
    borderRadius: "8px",
    border: "1px solid #E0E0E0",
    fontSize: "13px",
    fontFamily: config.fontFamily,
    outline: "none",
    boxSizing: "border-box",
    color: "#333",
    backgroundColor: "white",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "11px",
    fontWeight: 600,
    color: "#666",
    marginBottom: "4px",
    textTransform: "uppercase",
    letterSpacing: "0.4px",
  };

  return (
    <div
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "16px",
        fontFamily: config.fontFamily,
      }}
    >
      {/* Cabeçalho do formulário */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "16px", gap: "8px" }}>
        <button
          onClick={onClose}
          aria-label="Voltar ao chat"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#888",
            padding: "4px",
            borderRadius: "4px",
            lineHeight: 1,
          }}
        >
          ←
        </button>
        <div>
          <p style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#333" }}>
            Marcar Agendamento
          </p>
          <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>
            Preenche os dados abaixo
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {/* Nome */}
        <div>
          <label style={labelStyle}>Nome *</label>
          <input
            name="name"
            type="text"
            required
            placeholder="O teu nome completo"
            value={form.name}
            onChange={handleChange}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = config.primaryColor)}
            onBlur={(e) => (e.target.style.borderColor = "#E0E0E0")}
          />
        </div>

        {/* Email */}
        <div>
          <label style={labelStyle}>Email *</label>
          <input
            name="email"
            type="email"
            required
            placeholder="email@exemplo.com"
            value={form.email}
            onChange={handleChange}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = config.primaryColor)}
            onBlur={(e) => (e.target.style.borderColor = "#E0E0E0")}
          />
        </div>

        {/* Telefone */}
        <div>
          <label style={labelStyle}>Telefone</label>
          <input
            name="phone"
            type="tel"
            placeholder="+351 912 345 678"
            value={form.phone}
            onChange={handleChange}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = config.primaryColor)}
            onBlur={(e) => (e.target.style.borderColor = "#E0E0E0")}
          />
        </div>

        {/* Barbeiro */}
        {config.barbers && config.barbers.length > 0 && (
          <div>
            <label style={labelStyle}>Barbeiro *</label>
            <select
              name="barber"
              required
              value={form.barber}
              onChange={handleChange}
              style={{ ...inputStyle, cursor: "pointer" }}
              onFocus={(e) => (e.target.style.borderColor = config.primaryColor)}
              onBlur={(e) => (e.target.style.borderColor = "#E0E0E0")}
            >
              <option value="">Escolhe um barbeiro...</option>
              {config.barbers.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
        )}

        {/* Data e Hora em linha */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
          <div>
            <label style={labelStyle}>Data *</label>
            <input
              name="date"
              type="date"
              required
              min={today}
              value={form.date}
              onChange={handleChange}
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = config.primaryColor)}
              onBlur={(e) => (e.target.style.borderColor = "#E0E0E0")}
            />
          </div>
          <div>
            <label style={labelStyle}>Hora *</label>
            <input
              name="time"
              type="time"
              required
              value={form.time}
              onChange={handleChange}
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = config.primaryColor)}
              onBlur={(e) => (e.target.style.borderColor = "#E0E0E0")}
            />
          </div>
        </div>

        {/* Observações */}
        <div>
          <label style={labelStyle}>Observações</label>
          <textarea
            name="notes"
            placeholder="Alguma informação adicional..."
            value={form.notes}
            onChange={handleChange}
            rows={2}
            style={{ ...inputStyle, resize: "none" }}
            onFocus={(e) => (e.target.style.borderColor = config.primaryColor)}
            onBlur={(e) => (e.target.style.borderColor = "#E0E0E0")}
          />
        </div>

        {/* Mensagem de erro */}
        {error && (
          <p style={{ color: "#E53E3E", fontSize: "12px", margin: 0 }}>{error}</p>
        )}

        {/* Botão de submeter */}
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            backgroundColor: isSubmitting ? "#ccc" : config.primaryColor,
            color: "white",
            fontSize: "14px",
            fontWeight: 700,
            cursor: isSubmitting ? "not-allowed" : "pointer",
            fontFamily: config.fontFamily,
            transition: "opacity 0.2s",
          }}
        >
          {isSubmitting ? "A agendar..." : "Confirmar Agendamento"}
        </button>
      </form>
    </div>
  );
}
