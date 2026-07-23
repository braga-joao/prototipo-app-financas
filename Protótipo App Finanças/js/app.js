/* ==========================================================================
   APP.JS
   Roteador simples da SPA: mostra/esconde as views ao clicar na navegação
   (sidebar no desktop, bottom-nav no mobile) e dispara a contagem de troca
   de abas usada pela lógica do AdSense (ver js/adsense.js).
   ========================================================================== */

   (function () {
    "use strict";
  
    const views = document.querySelectorAll(".view");
    const navButtons = document.querySelectorAll("[data-view]");
  
    /**
     * Troca a view ativa da SPA.
     * @param {string} viewName - ex: "dashboard", "maela", "cofre", "planos"
     */
    function goToView(viewName) {
      // Atualiza as seções (esconde todas, mostra só a escolhida)
      views.forEach((section) => {
        section.classList.toggle("active", section.dataset.view === viewName);
      });
  
      // Atualiza o estado visual "active" em todos os botões de navegação
      // (sidebar + bottom-nav ficam sincronizados)
      navButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.view === viewName);
      });
  
      // Sobe o scroll ao trocar de tela
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  
      // ---- Regra de frequência do AdSense ----
      // Cada troca de aba conta para a lógica de exibição/atualização do
      // banner de anúncio. A implementação real fica em js/adsense.js.
      if (window.AdsenseManager) {
        window.AdsenseManager.registerTabSwitch(viewName);
      }
    }
  
    // Liga o clique de qualquer botão com [data-view] (sidebar + bottom-nav)
    navButtons.forEach((btn) => {
      btn.addEventListener("click", () => goToView(btn.dataset.view));
    });
  
    // Inicialização geral do app quando o DOM estiver pronto
    document.addEventListener("DOMContentLoaded", () => {
      if (window.DashboardModule) window.DashboardModule.render();
      if (window.CofreModule) window.CofreModule.init();
      if (window.MaelaModule) window.MaelaModule.init();
      if (window.PlanosModule) window.PlanosModule.init();
      if (window.AdsenseManager) window.AdsenseManager.init();
    });
  })();