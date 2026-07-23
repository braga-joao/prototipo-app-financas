/* ==========================================================================
   ADSENSE.JS
   Lógica de anúncios pedida no briefing:
   "a cada 5 trocas de abas pelo usuário, o banner de anúncio deve ser
   carregado/atualizado".

   Como não temos ainda o PUBLISHER_ID / SLOT_ID reais (CONFIG.ADSENSE em
   js/config.js), este módulo já funciona sozinho mostrando um placeholder
   visual no lugar do anúncio. No dia em que o cliente enviar os dados:

     1) Preencha CONFIG.ADSENSE.PUBLISHER_ID e CONFIG.ADSENSE.SLOT_ID
        em js/config.js
     2) Mude CONFIG.ADSENSE.ENABLED para true
     3) Descomente a tag <script> do AdSense no <head> do index.html

   Nenhuma outra alteração é necessária — o módulo detecta a config e
   passa a carregar/atualizar o anúncio real automaticamente.
   ========================================================================== */

   const AdsenseManager = (function () {
    "use strict";
  
    // Contador de trocas de aba (não precisa persistir entre sessões)
    let tabSwitchCount = 0;
  
    const AD_CONTAINER_ID = "adSlotDashboard";
  
    /**
     * Desenha o placeholder (usado enquanto CONFIG.ADSENSE.ENABLED = false)
     */
    function renderPlaceholder(container) {
      container.innerHTML = `
        <div class="ad-slot-placeholder">
          <strong>Espaço reservado — Google AdSense</strong>
          Configure PUBLISHER_ID e SLOT_ID em js/config.js para ativar.
          (Atualiza a cada ${CONFIG.ADSENSE.TABS_PER_AD_REFRESH} trocas de aba — trocas até agora: ${tabSwitchCount})
        </div>
      `;
    }
  
    /**
     * Injeta (ou reinjeta) o bloco real do AdSense.
     * O AdSense não "atualiza" um mesmo <ins> facilmente — a forma
     * recomendada pelo Google para simular atualização em SPA é recriar o
     * elemento <ins class="adsbygoogle"> e chamar (adsbygoogle = window.adsbygoogle || []).push({})
     * novamente.
     */
    function renderRealAd(container) {
      container.innerHTML = ""; // remove o anúncio anterior
  
      const ins = document.createElement("ins");
      ins.className = "adsbygoogle";
      ins.style.display = "block";
      ins.style.width = "100%";
      ins.setAttribute("data-ad-client", CONFIG.ADSENSE.PUBLISHER_ID);
      ins.setAttribute("data-ad-slot", CONFIG.ADSENSE.SLOT_ID);
      ins.setAttribute("data-ad-format", CONFIG.ADSENSE.AD_FORMAT);
      ins.setAttribute(
        "data-full-width-responsive",
        String(CONFIG.ADSENSE.AD_FULL_WIDTH_RESPONSIVE)
      );
  
      container.appendChild(ins);
  
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (err) {
        // Se o script do AdSense ainda não carregou (ex: tag comentada no
        // <head>), evita quebrar o app — só avisa no console.
        console.warn("[AdsenseManager] Não foi possível carregar o anúncio:", err);
      }
    }
  
    /**
     * Decide se mostra placeholder ou anúncio real, e desenha na tela.
     */
    function refreshAd() {
      const container = document.getElementById(AD_CONTAINER_ID);
      if (!container) return; // a view do dashboard pode não estar montada ainda
  
      const configPronta =
        CONFIG.ADSENSE.ENABLED &&
        CONFIG.ADSENSE.PUBLISHER_ID &&
        !CONFIG.ADSENSE.PUBLISHER_ID.includes("XXXX") &&
        CONFIG.ADSENSE.SLOT_ID &&
        !CONFIG.ADSENSE.SLOT_ID.includes("0000000000");
  
      if (configPronta) {
        renderRealAd(container);
      } else {
        renderPlaceholder(container);
      }
    }
  
    /**
     * Chamado pelo app.js toda vez que o usuário troca de aba/view.
     */
    function registerTabSwitch(viewName) {
      tabSwitchCount += 1;
  
      const cadaQuantasTrocas = CONFIG.ADSENSE.TABS_PER_AD_REFRESH;
  
      if (tabSwitchCount % cadaQuantasTrocas === 0) {
        refreshAd();
      }
  
      // Sempre que o usuário entrar no Dashboard, garante que o slot já
      // tenha algo desenhado (mesmo fora da regra dos 5), pra não ficar
      // com um espaço vazio na primeira visita.
      if (viewName === "dashboard") {
        const container = document.getElementById(AD_CONTAINER_ID);
        if (container && container.innerHTML.trim() === "") {
          refreshAd();
        }
      }
    }
  
    function init() {
      refreshAd(); // primeira renderização (o app abre no Dashboard)
    }
  
    return {
      init,
      registerTabSwitch,
      getTabSwitchCount: () => tabSwitchCount
    };
  })();
  
  window.AdsenseManager = AdsenseManager;