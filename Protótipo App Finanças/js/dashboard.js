/* ==========================================================================
   DASHBOARD.JS
   Renderiza os cards de resumo, a meta principal e o gráfico "simulado"
   de economia (dados fictícios em CONFIG.DASHBOARD_MOCK, ver config.js).

   Quando houver uma fonte de dados real (backend, planilha, API própria),
   basta substituir a leitura de CONFIG.DASHBOARD_MOCK pela chamada real
   dentro da função getDashboardData().
   ========================================================================== */

   const DashboardModule = (function () {
    "use strict";
  
    function formatBRL(valor) {
      return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      });
    }
  
    // Ponto único de leitura dos dados do dashboard — trocar aqui quando
    // integrar com uma fonte de dados real.
    function getDashboardData() {
      return CONFIG.DASHBOARD_MOCK;
    }
  
    function renderSummaryCards(data) {
      const grid = document.getElementById("summaryGrid");
      if (!grid) return;
  
      grid.innerHTML = `
        <div class="summary-card">
          <div class="summary-label">Saldo atual</div>
          <div class="summary-value tabular">${formatBRL(data.saldoAtual)}</div>
          <div class="summary-delta">Atualizado agora</div>
        </div>
  
        <div class="summary-card">
          <div class="summary-label">Economia do mês</div>
          <div class="summary-value tabular accent">${formatBRL(data.economiaDoMes)}</div>
          <div class="summary-delta positive">+ vs. mês anterior</div>
        </div>
  
        <div class="summary-card">
          <div class="summary-label">Meta principal</div>
          <div class="summary-value tabular">${Math.round(
            (data.metaPrincipal.valorAtual / data.metaPrincipal.valorAlvo) * 100
          )}%</div>
          <div class="summary-delta">${data.metaPrincipal.nome}</div>
        </div>
      `;
    }
  
    function renderGoalPreview(data) {
      const { nome, valorAtual, valorAlvo } = data.metaPrincipal;
      const percent = Math.min(100, Math.round((valorAtual / valorAlvo) * 100));
  
      document.getElementById("metaNomeLabel").textContent = nome;
      document.getElementById("metaValoresLabel").textContent =
        `${formatBRL(valorAtual)} / ${formatBRL(valorAlvo)}`;
      document.getElementById("metaPercentLabel").textContent = `${percent}%`;
      document.getElementById("metaProgressFill").style.width = `${percent}%`;
    }
  
    /**
     * Desenha um gráfico de linha simples (sem bibliotecas externas) no
     * <canvas id="economyChart">, com base no histórico mockado.
     */
    function renderChart(historico) {
      const canvas = document.getElementById("economyChart");
      if (!canvas) return;
  
      // Ajusta a resolução do canvas para a tela (fica nítido em telas retina)
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
  
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
  
      const width = rect.width;
      const height = rect.height;
      const padding = 24;
  
      ctx.clearRect(0, 0, width, height);
  
      const max = Math.max(...historico);
      const min = Math.min(...historico);
      const range = max - min || 1;
  
      const stepX = (width - padding * 2) / (historico.length - 1);
  
      const pontos = historico.map((valor, i) => {
        const x = padding + i * stepX;
        const y =
          height - padding - ((valor - min) / range) * (height - padding * 2);
        return { x, y };
      });
  
      // Linhas guia horizontais discretas
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      for (let i = 0; i <= 3; i++) {
        const y = padding + ((height - padding * 2) / 3) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
      }
  
      // Área sob a linha (gradiente verde neon suave)
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, "rgba(57,255,20,0.25)");
      gradient.addColorStop(1, "rgba(57,255,20,0)");
  
      ctx.beginPath();
      ctx.moveTo(pontos[0].x, height - padding);
      pontos.forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.lineTo(pontos[pontos.length - 1].x, height - padding);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();
  
      // Linha principal com brilho neon
      ctx.beginPath();
      pontos.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.strokeStyle = "#39ff14";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = "rgba(57,255,20,0.6)";
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.shadowBlur = 0;
  
      // Pontos nos vértices
      pontos.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#000";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#39ff14";
        ctx.stroke();
      });
    }
  
    function render() {
      const data = getDashboardData();
      renderSummaryCards(data);
      renderGoalPreview(data);
      renderChart(data.historicoEconomia);
    }
  
    // Redesenha o gráfico se a janela for redimensionada (ex: rotação no mobile)
    window.addEventListener("resize", () => {
      const view = document.getElementById("view-dashboard");
      if (view && view.classList.contains("active")) {
        renderChart(getDashboardData().historicoEconomia);
      }
    });
  
    return { render };
  })();
  
  window.DashboardModule = DashboardModule;