/* ==========================================================================
   GEMINI.JS
   Chat da "Maela" integrado à API do Gemini (Google).

   Configurações (chave, modelo, personalidade) ficam todas em
   js/config.js -> CONFIG.GEMINI. Este arquivo só contém a lógica.

   ATENÇÃO: a chave fica exposta no front-end (ver aviso completo em
   config.js). Risco assumido pelo cliente.
   ========================================================================== */

   const MaelaModule = (function () {
    "use strict";
  
    let chatMessagesEl;
    let chatFormEl;
    let chatInputEl;
    let chatSendBtnEl;
  
    // Histórico da conversa no formato esperado pela API do Gemini
    // (contents: [{ role: "user"|"model", parts: [{text}] }])
    let historicoConversa = [];
  
    function chaveConfigurada() {
      return (
        CONFIG.GEMINI.API_KEY &&
        CONFIG.GEMINI.API_KEY !== "COLE_SUA_CHAVE_AQUI" &&
        CONFIG.GEMINI.API_KEY.trim() !== ""
      );
    }
  
    function addMessage(texto, tipo) {
      // tipo: "bot" | "user" | "system"
      const bubble = document.createElement("div");
      bubble.className = `msg ${tipo}`;
      bubble.textContent = texto;
      chatMessagesEl.appendChild(bubble);
      chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
      return bubble;
    }
  
    function addTypingIndicator() {
      const bubble = document.createElement("div");
      bubble.className = "msg bot";
      bubble.id = "typingIndicator";
      bubble.innerHTML = `<span class="typing-dots"><span></span><span></span><span></span></span>`;
      chatMessagesEl.appendChild(bubble);
      chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
    }
  
    function removeTypingIndicator() {
      const el = document.getElementById("typingIndicator");
      if (el) el.remove();
    }
  
    /**
     * Faz a chamada real para a API do Gemini.
     * Documentação: https://ai.google.dev/gemini-api/docs
     */
    async function perguntarParaGemini(mensagemUsuario) {
      const url = `${CONFIG.GEMINI.API_URL}${CONFIG.GEMINI.MODEL}:generateContent?key=${CONFIG.GEMINI.API_KEY}`;
  
      // Monta o histórico para dar contexto à conversa
      historicoConversa.push({ role: "user", parts: [{ text: mensagemUsuario }] });
  
      const body = {
        contents: historicoConversa,
        systemInstruction: {
          parts: [{ text: CONFIG.GEMINI.SYSTEM_INSTRUCTION }]
        },
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 400
        }
      };
  
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
  
      if (!response.ok) {
        const erroTexto = await response.text();
        throw new Error(`Gemini API respondeu ${response.status}: ${erroTexto}`);
      }
  
      const data = await response.json();
  
      const respostaTexto =
        data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
        "Desculpa, não consegui pensar em uma resposta agora. Pode reformular a pergunta?";
  
      historicoConversa.push({ role: "model", parts: [{ text: respostaTexto }] });
  
      return respostaTexto;
    }
  
    async function handleSubmit(event) {
      event.preventDefault();
  
      const texto = chatInputEl.value.trim();
      if (!texto) return;
  
      // Se a chave ainda não foi configurada, avisa e nem tenta chamar a API
      if (!chaveConfigurada()) {
        addMessage(texto, "user");
        chatInputEl.value = "";
        addMessage(
          "A Maela ainda não está conectada à API do Gemini. Configure CONFIG.GEMINI.API_KEY em js/config.js para ativar as respostas reais.",
          "system"
        );
        return;
      }
  
      addMessage(texto, "user");
      chatInputEl.value = "";
      chatInputEl.disabled = true;
      chatSendBtnEl.disabled = true;
  
      addTypingIndicator();
  
      try {
        const resposta = await perguntarParaGemini(texto);
        removeTypingIndicator();
        addMessage(resposta, "bot");
      } catch (err) {
        removeTypingIndicator();
        console.error("[MaelaModule] Erro ao consultar o Gemini:", err);
        addMessage(
          "Tive um problema para responder agora. Verifique a chave da API e a conexão, e tente de novo em instantes.",
          "system"
        );
      } finally {
        chatInputEl.disabled = false;
        chatSendBtnEl.disabled = false;
        chatInputEl.focus();
      }
    }
  
    function init() {
      chatMessagesEl = document.getElementById("chatMessages");
      chatFormEl = document.getElementById("chatForm");
      chatInputEl = document.getElementById("chatInput");
      chatSendBtnEl = document.getElementById("chatSendBtn");
  
      if (!chatFormEl) return;
  
      // Mensagem inicial de boas-vindas
      addMessage(
        "Oi! Eu sou a Maela 👋 Posso te ajudar com dicas de economia, organização financeira e metas. O que você quer saber?",
        "bot"
      );
  
      if (!chaveConfigurada()) {
        addMessage(
          "Modo demonstração: a chave da API do Gemini ainda não foi configurada (js/config.js).",
          "system"
        );
      }
  
      chatFormEl.addEventListener("submit", handleSubmit);
    }
  
    return { init };
  })();
  
  window.MaelaModule = MaelaModule;