/* ==========================================================================
   PLANOS.JS
   Botão "Assinar Premium" -> leva ao checkout real do Kiwify.

   O link fica em js/config.js -> CONFIG.KIWIFY.CHECKOUT_URL.
   Enquanto estiver vazio, o clique mostra um aviso simples em vez de
   redirecionar para lugar nenhum (evita link quebrado em produção).
   ========================================================================== */

   const PlanosModule = (function () {
    "use strict";
  
    function handleClickAssinar() {
      const url = CONFIG.KIWIFY.CHECKOUT_URL;
  
      if (!url) {
        alert(
          "O link de checkout do plano Premium ainda não foi configurado.\n" +
            "Assim que o cliente enviar, cole em CONFIG.KIWIFY.CHECKOUT_URL " +
            "(arquivo js/config.js)."
        );
        return;
      }
  
      // Abre o checkout do Kiwify em uma nova aba
      window.open(url, "_blank", "noopener,noreferrer");
    }
  
    function init() {
      const btn = document.getElementById("btnAssinarPremium");
      if (!btn) return;
      btn.addEventListener("click", handleClickAssinar);
    }
  
    return { init };
  })();
  
  window.PlanosModule = PlanosModule;