/* ==========================================================================
   COFRE.JS
   Tela "Meu Cofre": permite criar metas de economia e acompanhar o
   progresso de cada uma. Os dados são salvos no localStorage do
   navegador (não precisa de back-end para funcionar).
   ========================================================================== */

   const CofreModule = (function () {
    "use strict";
  
    const STORAGE_KEY = "neopoupa_metas";
  
    let goalsGridEl, modalEl, formEl, btnNovaMetaEl, btnCancelarEl;
  
    function formatBRL(valor) {
      return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    }
  
    function carregarMetas() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (err) {
        console.warn("[CofreModule] Não foi possível ler o localStorage:", err);
        return [];
      }
    }
  
    function salvarMetas(metas) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(metas));
    }
  
    function criarCardMeta(meta) {
      const percent = Math.min(100, Math.round((meta.valorAtual / meta.valorAlvo) * 100));
  
      const card = document.createElement("div");
      card.className = "goal-card";
      card.innerHTML = `
        <div class="goal-card-top">
          <span class="goal-name">${meta.nome}</span>
          <button class="goal-delete" title="Excluir meta" data-id="${meta.id}">Excluir</button>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${percent}%"></div>
        </div>
        <div class="goal-values">
          <span>${percent}% concluído</span>
          <strong>${formatBRL(meta.valorAtual)} / ${formatBRL(meta.valorAlvo)}</strong>
        </div>
      `;
  
      card.querySelector(".goal-delete").addEventListener("click", () => {
        excluirMeta(meta.id);
      });
  
      return card;
    }
  
    function renderGoals() {
      const metas = carregarMetas();
      goalsGridEl.innerHTML = "";
  
      if (metas.length === 0) {
        goalsGridEl.innerHTML = `
          <div class="empty-state">
            Você ainda não tem metas. Clique em "Nova meta" para começar a guardar dinheiro para algo importante.
          </div>
        `;
        return;
      }
  
      metas.forEach((meta) => goalsGridEl.appendChild(criarCardMeta(meta)));
    }
  
    function excluirMeta(id) {
      const metas = carregarMetas().filter((m) => m.id !== id);
      salvarMetas(metas);
      renderGoals();
    }
  
    function abrirModal() {
      modalEl.classList.add("active");
      document.getElementById("metaNome").focus();
    }
  
    function fecharModal() {
      modalEl.classList.remove("active");
      formEl.reset();
    }
  
    function handleSubmitNovaMeta(event) {
      event.preventDefault();
  
      const nome = document.getElementById("metaNome").value.trim();
      const valorAlvo = parseFloat(document.getElementById("metaValorAlvo").value);
      const valorAtual = parseFloat(document.getElementById("metaValorAtual").value) || 0;
  
      if (!nome || !valorAlvo || valorAlvo <= 0) return;
  
      const novaMeta = {
        id: `meta_${Date.now()}`,
        nome,
        valorAlvo,
        valorAtual: Math.min(valorAtual, valorAlvo)
      };
  
      const metas = carregarMetas();
      metas.push(novaMeta);
      salvarMetas(metas);
  
      renderGoals();
      fecharModal();
    }
  
    function init() {
      goalsGridEl = document.getElementById("goalsGrid");
      modalEl = document.getElementById("modalNovaMeta");
      formEl = document.getElementById("formNovaMeta");
      btnNovaMetaEl = document.getElementById("btnNovaMeta");
      btnCancelarEl = document.getElementById("btnCancelarMeta");
  
      if (!goalsGridEl) return;
  
      btnNovaMetaEl.addEventListener("click", abrirModal);
      btnCancelarEl.addEventListener("click", fecharModal);
      formEl.addEventListener("submit", handleSubmitNovaMeta);
  
      // Fecha o modal clicando fora da caixa
      modalEl.addEventListener("click", (e) => {
        if (e.target === modalEl) fecharModal();
      });
  
      renderGoals();
    }
  
    return { init };
  })();
  
  window.CofreModule = CofreModule;