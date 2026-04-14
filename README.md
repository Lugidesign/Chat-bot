# 🤖 Chatbot White-Label com IA

Plataforma de chatbot inteligente powered by **Anthropic Claude**, construída em **Next.js**. Cada cliente tem o seu próprio deploy com branding, cores, personagem animado e FAQ personalizados.

---

## 📦 Tecnologias

| Stack | Detalhe |
|-------|---------|
| Framework | Next.js 15 (App Router) |
| IA | Anthropic Claude claude-sonnet-4-20250514 |
| Email | Resend |
| Deploy | Vercel |
| Linguagem | TypeScript |

---

## 🚀 Configurar um novo cliente

### 1. Clona / duplica o projeto

```bash
git clone https://github.com/teu-utilizador/chatbot-platform.git nome-do-cliente
cd nome-do-cliente
npm install
```

### 2. Configura as variáveis de ambiente

```bash
cp .env.example .env.local
```

Abre o `.env.local` e preenche:

```env
ANTHROPIC_API_KEY=sk-ant-...       # Obtém em console.anthropic.com
RESEND_API_KEY=re_...               # Obtém em resend.com
NEXT_PUBLIC_APP_URL=https://cliente.vercel.app
```

### 3. Personaliza o cliente

Edita o ficheiro `config/client.config.json`:

```json
{
  "clientId": "barbearia-modern-001",
  "companyName": "Barbearia Modern",
  "logoUrl": "https://link-para-o-logo.png",
  "primaryColor": "#6C3FE8",
  "backgroundColor": "#FFFFFF",
  "fontFamily": "'Inter', sans-serif",
  "characterName": "Max",
  "tone": "amigável",
  "systemPrompt": "Instruções específicas do cliente...",
  "fallbackMessage": "Não tenho essa informação, mas posso ligar-te à equipa!",
  "humanContactLabel": "Falar com a equipa",
  "humanContactLink": "https://wa.me/351912345678",
  "faq": [...],
  "appointmentEnabled": true,
  "appointmentEmailTo": "reservas@cliente.com",
  "appointmentEmailFrom": "noreply@teudominio.com",
  "widgetPosition": "bottom-right",
  "welcomeMessage": "Olá! Como posso ajudar?"
}
```

### 4. Testa localmente

```bash
npm run dev
# Abre http://localhost:3000
```

### 5. Faz deploy na Vercel

```bash
# Opção A: via CLI
npx vercel --prod

# Opção B: liga o repositório em vercel.com
# Dashboard > Add New > Project > Import Git Repository
```

> ⚠️ Lembra-te de adicionar as variáveis de ambiente no painel da Vercel antes de fazer deploy.

---

## 📋 Campos da Config (client.config.json)

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `clientId` | string | Identificador único do cliente |
| `companyName` | string | Nome da empresa (aparece no widget) |
| `logoUrl` | string | URL do logo (recomendado: PNG transparente 120x40px) |
| `primaryColor` | string | Cor principal em HEX (camisola do personagem + botões) |
| `backgroundColor` | string | Cor de fundo do widget |
| `fontFamily` | string | Fonte CSS (inclui fallbacks) |
| `characterName` | string | Nome do personagem animado |
| `tone` | enum | `formal`, `amigável`, `técnico` ou `divertido` |
| `systemPrompt` | string | Instruções base do assistente IA |
| `fallbackMessage` | string | Mensagem quando o bot não sabe responder |
| `humanContactLabel` | string | Texto do botão de contacto humano |
| `humanContactLink` | string | Link (WhatsApp, email, telefone, etc.) |
| `faq` | array | Perguntas e respostas frequentes |
| `appointmentEnabled` | boolean | Ativa/desativa o módulo de agendamento |
| `appointmentEmailTo` | string | Email que recebe os agendamentos |
| `appointmentEmailFrom` | string | Email de origem (deve ser verificado no Resend) |
| `widgetPosition` | enum | `bottom-right` ou `bottom-left` |
| `welcomeMessage` | string | Primeira mensagem do bot ao abrir o chat |

---

## 🌐 Embed no site do cliente

Após o deploy na Vercel, fornece este código ao cliente para colocar antes de `</body>`:

```html
<script
  src="https://SEU-DEPLOY.vercel.app/widget.js"
  data-client-id="ID-DO-CLIENTE"
  async
></script>
```

Funciona em qualquer site: WordPress, Wix, Webflow, HTML estático, etc.

---

## 📁 Estrutura do Projeto

```
chatbot-platform/
├── app/
│   ├── api/
│   │   ├── chat/route.ts          # Endpoint do chat com streaming
│   │   ├── appointment/route.ts   # Endpoint de agendamento + email
│   │   └── config/route.ts        # Endpoint de config pública
│   ├── widget/
│   │   ├── page.tsx               # Página carregada no iframe
│   │   └── WidgetPage.tsx         # Componente cliente da página
│   ├── layout.tsx
│   ├── page.tsx                   # Página de preview/demo
│   └── globals.css
├── components/
│   └── ChatWidget/
│       ├── index.tsx              # Widget principal (bubble + janela)
│       ├── ChatBubble.tsx         # Botão flutuante
│       ├── ChatWindow.tsx         # Janela do chat
│       ├── MessageList.tsx        # Lista de mensagens
│       ├── MessageInput.tsx       # Campo de input
│       ├── AppointmentForm.tsx    # Formulário de agendamento
│       └── AnimatedCharacter.tsx  # Personagem SVG animado
├── config/
│   └── client.config.json         # ← EDITA AQUI para cada cliente
├── lib/
│   ├── anthropic.ts               # Cliente Anthropic
│   ├── resend.ts                  # Cliente Resend + email HTML
│   └── config.ts                  # Carregador e builder do system prompt
├── types/
│   └── index.ts                   # Tipos TypeScript globais
├── public/
│   └── widget.js                  # Script de embed para sites externos
├── .env.example                   # Template das variáveis de ambiente
└── README.md
```

---

## 🎨 Personalizar o Personagem Animado

O personagem em `components/ChatWidget/AnimatedCharacter.tsx` é um SVG puro com animações CSS.

**O que muda automaticamente com a config:**
- Cor da camisola → `primaryColor`
- Nome exibido no header → `characterName`

**Para personalizar a aparência:**
- Edita o SVG diretamente no ficheiro `AnimatedCharacter.tsx`
- O personagem tem 3 estados: `idle` (flutua), `thinking` (balão de pensamento), `talking` (boca abre)

---

## 📧 Configurar o Resend

1. Cria conta em [resend.com](https://resend.com)
2. Verifica o teu domínio (DNS)
3. Cria uma API key
4. Usa o email verificado em `appointmentEmailFrom`

> Para testes, podes usar `onboarding@resend.dev` como `appointmentEmailFrom` — funciona sem verificar domínio.

---

## ⚡ Marcadores de Ação (para o System Prompt)

O sistema usa marcadores especiais na resposta do Claude para desencadear ações:

| Marcador | Efeito |
|----------|--------|
| `[AGENDAR]` | Abre o formulário de agendamento |
| `[ESCALAR]` | Mostra o ecrã de contacto humano |

Estes marcadores são **removidos** do texto antes de serem exibidos ao utilizador.

---

## 🔒 Segurança

- A API key da Anthropic nunca é exposta ao cliente (só no servidor)
- O endpoint `/api/config` retorna apenas campos públicos
- Inputs de utilizador são sanitizados antes de enviados ao Claude
- `.env.local` está no `.gitignore`

---

Desenvolvido por **Luigi Design** · [luigidesign.com](https://luigidesign.com)
