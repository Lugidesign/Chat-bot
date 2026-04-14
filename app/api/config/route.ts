// ============================================================
// API Route: /api/config
// Retorna a configuração pública do cliente (sem dados sensíveis)
// Usada pelo widget embed para carregar branding e definições
// ============================================================

import { getClientConfig } from "@/lib/config";

export async function GET() {
  try {
    const config = getClientConfig();

    // Retorna apenas os campos públicos — nunca expõe emails internos ou API keys
    const publicConfig = {
      clientId: config.clientId,
      companyName: config.companyName,
      logoUrl: config.logoUrl,
      primaryColor: config.primaryColor,
      backgroundColor: config.backgroundColor,
      fontFamily: config.fontFamily,
      characterName: config.characterName,
      tone: config.tone,
      widgetPosition: config.widgetPosition,
      welcomeMessage: config.welcomeMessage,
      fallbackMessage: config.fallbackMessage,
      humanContactLabel: config.humanContactLabel,
      humanContactLink: config.humanContactLink,
      appointmentEnabled: config.appointmentEnabled,
      faq: config.faq,
    };

    return Response.json(publicConfig, {
      headers: {
        // Permite que o widget embed carregue a config de qualquer domínio
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (error) {
    console.error("[/api/config] Erro:", error);
    return Response.json(
      { error: "Erro ao carregar configuração." },
      { status: 500 }
    );
  }
}
