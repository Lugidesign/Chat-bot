/**
 * Script de embed do chatbot white-label
 *
 * Como usar no site do cliente:
 * <script src="https://SEU-DEPLOY.vercel.app/widget.js" data-client-id="demo-001" async></script>
 *
 * O script cria automaticamente um iframe flutuante com o chatbot.
 */
(function () {
  "use strict";

  // Evita carregar o script mais de uma vez
  if (window.__chatbotLoaded) return;
  window.__chatbotLoaded = true;

  // Lê o script tag atual para obter a URL base e o client-id
  var scripts = document.getElementsByTagName("script");
  var currentScript = scripts[scripts.length - 1];
  var scriptSrc = currentScript.src;
  var clientId = currentScript.getAttribute("data-client-id") || "default";

  // Extrai a URL base do script (ex: https://cliente.vercel.app)
  var baseUrl = scriptSrc.replace(/\/widget\.js.*$/, "");

  // Só carrega em desktop (largura > 768px)
  if (window.innerWidth <= 768) return;

  // Estilos do iframe e do container
  var styles = `
    #chatbot-widget-container {
      position: fixed;
      bottom: 0;
      right: 0;
      width: 420px;
      height: 660px;
      z-index: 2147483647;
      pointer-events: none;
      border: none;
      overflow: hidden;
    }
    #chatbot-widget-iframe {
      width: 100%;
      height: 100%;
      border: none;
      background: transparent;
      pointer-events: auto;
    }
  `;

  // Injeta os estilos na página
  var styleEl = document.createElement("style");
  styleEl.innerHTML = styles;
  document.head.appendChild(styleEl);

  // Cria o container
  var container = document.createElement("div");
  container.id = "chatbot-widget-container";

  // Cria o iframe apontando para a página /widget do deploy do cliente
  var iframe = document.createElement("iframe");
  iframe.id = "chatbot-widget-iframe";
  iframe.src = baseUrl + "/widget?clientId=" + encodeURIComponent(clientId);
  iframe.title = "Chat de Apoio";
  iframe.setAttribute("allow", "microphone");
  iframe.setAttribute("loading", "lazy");

  container.appendChild(iframe);
  document.body.appendChild(container);

  // Comunicação entre iframe e página pai (para ajustar tamanho se necessário)
  window.addEventListener("message", function (event) {
    // Verifica que a mensagem vem do nosso iframe
    if (event.origin !== baseUrl) return;

    if (event.data && event.data.type === "chatbot-resize") {
      container.style.height = event.data.height + "px";
    }
  });
})();
