/** @type {import('next').NextConfig} */
const nextConfig = {
  // Permite carregar imagens de qualquer domínio (para logos dos clientes)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },

  // Headers de segurança e CORS para o widget embed
  async headers() {
    return [
      {
        // Permite que o script widget.js e a página /widget sejam carregados de qualquer site
        source: "/(widget.js|widget)",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "X-Frame-Options", value: "ALLOWALL" },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *",
          },
        ],
      },
      {
        // Headers CORS para as API Routes
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, POST, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "Content-Type" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
