// ============================================================
// Tipos globais da plataforma de chatbot white-label
// ============================================================

// Configuração completa de um cliente
export interface ClientConfig {
  // Identificação
  clientId: string;
  companyName: string;
  logoUrl: string;

  // Aparência
  primaryColor: string;       // ex: "#6C3FE8"
  backgroundColor: string;    // ex: "#FFFFFF"
  fontFamily: string;         // ex: "Inter, sans-serif"
  characterName: string;      // Nome do personagem animado, ex: "Lumi"

  // Comportamento da IA
  tone: string;
  systemPrompt: string;       // Instruções base do assistente
  fallbackMessage: string;    // Mensagem quando não sabe responder
  humanContactLabel: string;  // ex: "Falar com um humano"
  humanContactLink: string;   // ex: "https://wa.me/351912345678"

  // FAQ
  faq: FAQItem[];

  // Agendamento
  appointmentEnabled: boolean;
  barbers?: string[];            // Lista de barbeiros disponíveis
  appointmentEmailTo?: string;   // Email que recebe os agendamentos
  appointmentEmailFrom?: string; // ex: "agendamentos@teudominio.com"

  // Widget
  widgetPosition: "bottom-right" | "bottom-left";
  welcomeMessage: string;        // Primeira mensagem do bot
}

// Item de FAQ
export interface FAQItem {
  question: string;
  answer: string;
  keywords?: string[]; // Palavras-chave para melhorar a deteção
}

// Mensagem no histórico do chat
export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp?: Date;
}

// Payload enviado para a API de chat
export interface ChatRequest {
  messages: ChatMessage[];
  clientId: string;
}

// Resposta da API de chat
export interface ChatResponse {
  message: string;
  action?: ChatAction;
}

// Ações especiais que o bot pode desencadear
export type ChatAction =
  | { type: "show_appointment_form" }
  | { type: "show_faq"; items: FAQItem[] }
  | { type: "escalate_human"; link: string; label: string };

// Payload do formulário de agendamento
export interface AppointmentRequest {
  clientId: string;
  name: string;
  email: string;
  phone?: string;
  barber?: string;
  date: string;   // formato: "YYYY-MM-DD"
  time: string;   // formato: "HH:MM"
  notes?: string;
}

// Estado interno do widget
export type WidgetView = "chat" | "appointment" | "escalate";
