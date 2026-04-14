// ============================================================
// API Route: /api/appointment
// Recebe os dados do agendamento e envia email via Resend
// ============================================================

import { NextRequest } from "next/server";
import { getClientConfig } from "@/lib/config";
import { sendAppointmentEmail } from "@/lib/resend";
import type { AppointmentRequest } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as AppointmentRequest;

    // Valida campos obrigatórios
    const { name, email, date, time } = body;
    if (!name || !email || !date || !time) {
      return Response.json(
        { error: "Campos obrigatórios em falta: nome, email, data e hora." },
        { status: 400 }
      );
    }

    // Valida formato de email simples
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { error: "Email inválido." },
        { status: 400 }
      );
    }

    // Carrega a config do cliente deste deploy
    const config = getClientConfig();

    // Verifica se agendamentos estão ativados para este cliente
    if (!config.appointmentEnabled) {
      return Response.json(
        { error: "Agendamentos não estão disponíveis para este cliente." },
        { status: 403 }
      );
    }

    // Envia o email de notificação
    await sendAppointmentEmail(body, config);

    return Response.json({
      success: true,
      message: `Agendamento confirmado! Entraremos em contacto com ${name} em breve.`,
    });
  } catch (error) {
    console.error("[/api/appointment] Erro:", error);
    return Response.json(
      { error: "Erro ao processar o agendamento. Tenta novamente." },
      { status: 500 }
    );
  }
}
