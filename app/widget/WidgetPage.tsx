"use client";

// ============================================================
// Componente cliente da página /widget
// Separado do page.tsx para poder usar "use client"
// (page.tsx é Server Component para ler a config no servidor)
// ============================================================

import { ChatWidget } from "@/components/ChatWidget";
import type { ClientConfig } from "@/types";

interface WidgetPageProps {
  config: ClientConfig;
}

export function WidgetPage({ config }: WidgetPageProps) {
  return (
    <>
      {/* Reset de estilos para o iframe não herdar nada do site pai */}
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body {
          background: transparent !important;
          overflow: hidden;
          font-family: ${config.fontFamily};
        }
      `}</style>
      <ChatWidget config={config} />
    </>
  );
}
