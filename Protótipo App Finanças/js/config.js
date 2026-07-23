/* 
   ESTE É O ÚNICO ARQUIVO QUE PRECISA SER EDITADO PELOS DADOS REAIS (AdSense, chave do Gemini e link do Kiwify).

   Basta substituir os valores marcados com "TODO" abaixo. Nenhum outro
   arquivo do projeto precisa ser tocado para isso funcionar. */

   const CONFIG = {

    /* 
       GOOGLE ADSENSE
       Enquanto o cliente não enviar o Publisher ID e o Slot ID, o app
       mostra um placeholder no lugar do anúncio (não quebra o layout).
     */
    ADSENSE: {
      // Ative isso quando tiver o Publisher ID e o site já estiver aprovado
      // no Google AdSense. Enquanto for "false", o app mostra um placeholder.
      ENABLED: false,
  
      // TODO: cliente vai fornecer. Formato: "ca-pub-XXXXXXXXXXXXXXXX"
      PUBLISHER_ID: "ca-pub-0000000000000000",
  
      // TODO: cliente vai fornecer. É o "slot" do bloco de anúncio criado
      // dentro do painel do AdSense (Anúncios > Por unidade de anúncio).
      SLOT_ID: "0000000000",
  
      // Formato do bloco de anúncio (não costuma precisar mexer)
      AD_FORMAT: "auto",
      AD_FULL_WIDTH_RESPONSIVE: true,
  
      // Regra de frequência: a cada X trocas de aba, o anúncio é
      // recarregado/atualizado. Pedido do briefing: a cada 5 trocas.
      TABS_PER_AD_REFRESH: 5
    },
  
    /* 
       GEMINI (chat da Maela)
     */
    GEMINI: {
      // TODO: cliente/dev vai colar a chave real gerada em
      // https://aistudio.google.com/app/apikey
      API_KEY: "COLE_SUA_CHAVE_AQUI",
  
      // Modelo usado nas requisições. Pode trocar por outro disponível
      // na conta (ex: "gemini-2.0-flash", "gemini-2.5-flash" etc).
      MODEL: "gemini-2.0-flash",
  
      // Endpoint oficial da API (não precisa alterar)
      API_URL: "https://generativelanguage.googleapis.com/v1beta/models/",
  
      // "Personalidade" da Maela — instrução enviada em toda conversa
      SYSTEM_INSTRUCTION:
        "Você é a Maela, assistente virtual de finanças pessoais do app " +
        "NeoPoupa. Responda sempre em português do Brasil, de forma " +
        "curta, prática e amigável, com foco em economia doméstica, " +
        "organização financeira, metas de poupança e educação " +
        "financeira. Nunca dê recomendações de investimento específicas " +
        "(ex: comprar ação X); em vez disso, oriente de forma educativa."
    },
  
    /* 
       KIWIFY (checkout do plano Premium)
     */
    KIWIFY: {
      // TODO: cliente vai fornecer o link real do produto/checkout,
      // algo como "https://pay.kiwify.com.br/xxxxxxx"
      CHECKOUT_URL: ""
    },
  
    /* 
       DADOS DO DASHBOARD (mock)
       O briefing pede um "gráfico simulado" — os valores abaixo são
       fictícios só para preencher a tela. Quando houver uma fonte de
       dados real (ex: backend, planilha, API própria), é só substituir
       estes números pela leitura correta.
     */
    DASHBOARD_MOCK: {
      saldoAtual: 4230.55,
      economiaDoMes: 610.0,
      metaPrincipal: {
        nome: "Reserva de emergência",
        valorAtual: 3200,
        valorAlvo: 10000
      },
      // Pontos do "gráfico simulado" de economia (últimos 7 meses)
      historicoEconomia: [180, 240, 190, 310, 280, 450, 610]
    }
  };