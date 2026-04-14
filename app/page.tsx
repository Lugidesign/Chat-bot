// ============================================================
// Página de preview/demo — mostra o widget em funcionamento
// Útil para testar antes de entregar ao cliente
// ============================================================

import { getClientConfig } from "@/lib/config";
import { ChatWidget } from "@/components/ChatWidget";

export default function Home() {
  const config = getClientConfig();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          textAlign: "center",
          color: "white",
          marginBottom: "40px",
        }}
      >
        <h1 style={{ fontSize: "32px", fontWeight: 800, margin: 0 }}>
          {config.companyName}
        </h1>
        <p style={{ margin: "8px 0 0", opacity: 0.8, fontSize: "16px" }}>
          Preview do chatbot — clica no botão em baixo à direita
        </p>
      </div>

      <div
        style={{
          background: "white",
          borderRadius: "16px",
          padding: "40px",
          maxWidth: "480px",
          width: "90%",
          boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
          textAlign: "center",
        }}
      >
        <p style={{ color: "#666", fontSize: "14px", lineHeight: 1.6, margin: 0 }}>
          Este é o site de demonstração do chatbot para{" "}
          <strong>{config.companyName}</strong>. O widget aparece no canto inferior
          direito. Em produção, este chat é embutido no site do cliente via{" "}
          <code
            style={{
              background: "#f4f4f4",
              padding: "2px 6px",
              borderRadius: "4px",
              fontSize: "13px",
            }}
          >
            {"<script>"}
          </code>{" "}
          tag.
        </p>
      </div>

      {/* Widget flutuante */}
      <ChatWidget config={config} />
    </main>
  );
}
