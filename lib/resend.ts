// ============================================================
// Cliente Resend — para envio de emails de agendamento
// Usa a variável de ambiente RESEND_API_KEY
// ============================================================

import { Resend } from "resend";
import type { AppointmentRequest, ClientConfig } from "@/types";

// Envia email de notificação de agendamento
export async function sendAppointmentEmail(
  appointment: AppointmentRequest,
  config: ClientConfig
): Promise<void> {
  // Cria instância apenas quando necessário (evita erro no build sem a env var)
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: config.appointmentEmailFrom ?? "noreply@resend.dev",
    to: config.appointmentEmailTo ?? "",
    subject: `Novo agendamento — ${config.companyName}`,
    html: buildAppointmentEmailHTML(appointment, config),
  });

  if (error) {
    throw new Error(`Erro ao enviar email: ${error.message}`);
  }
}

// Gera o HTML do email de agendamento
function buildAppointmentEmailHTML(
  appt: AppointmentRequest,
  config: ClientConfig
): string {
  const formattedDate = new Date(appt.date).toLocaleDateString("pt-PT", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `
<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: 0 auto; }
    .header { background: ${config.primaryColor}; color: white; padding: 24px; border-radius: 8px 8px 0 0; }
    .body { padding: 24px; border: 1px solid #eee; border-radius: 0 0 8px 8px; }
    .field { margin-bottom: 16px; }
    .label { font-size: 12px; color: #888; text-transform: uppercase; letter-spacing: 0.5px; }
    .value { font-size: 16px; font-weight: 600; margin-top: 4px; }
    .footer { margin-top: 24px; font-size: 12px; color: #aaa; text-align: center; }
  </style>
</head>
<body>
  <div class="header">
    <h2 style="margin:0">📅 Novo Agendamento</h2>
    <p style="margin:4px 0 0">${config.companyName}</p>
  </div>
  <div class="body">
    <div class="field">
      <div class="label">Nome do Cliente</div>
      <div class="value">${appt.name}</div>
    </div>
    <div class="field">
      <div class="label">Email</div>
      <div class="value">${appt.email}</div>
    </div>
    ${appt.phone ? `
    <div class="field">
      <div class="label">Telefone</div>
      <div class="value">${appt.phone}</div>
    </div>` : ""}
    ${appt.barber ? `
    <div class="field">
      <div class="label">Barbeiro</div>
      <div class="value">${appt.barber}</div>
    </div>` : ""}
    <div class="field">
      <div class="label">Data</div>
      <div class="value">${formattedDate}</div>
    </div>
    <div class="field">
      <div class="label">Hora</div>
      <div class="value">${appt.time}</div>
    </div>
    ${appt.notes ? `
    <div class="field">
      <div class="label">Observações</div>
      <div class="value">${appt.notes}</div>
    </div>` : ""}
    <div class="footer">
      Agendamento recebido via chatbot ${config.characterName} · ${config.companyName}
    </div>
  </div>
</body>
</html>`;
}
