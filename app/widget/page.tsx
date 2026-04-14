// ============================================================
// Página /widget — carregada dentro do iframe embeddable
// Renderiza apenas o ChatWidget isolado, sem layout da app
// ============================================================

import { getClientConfig } from "@/lib/config";
import { WidgetPage } from "./WidgetPage";

export default function Widget() {
  const config = getClientConfig();
  return <WidgetPage config={config} />;
}
