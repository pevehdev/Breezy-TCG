// Catálogo oficial das 38 cartas + 20 monstros de fusão (39 receitas únicas)
window.GRIMORIO_DATA = {
  EL_ICON: {
    "Fogo": "🔥",
    "Água": "💧",
    "Pedra": "🪨",
    "Planta": "🌿",
    "Raio": "⚡",
    "Vento": "🌪️",
    "Luz": "☀️",
    "Sombra": "🌙"
  },

  CARDS: {
    // Base & Suporte
    escudeiro_agil:            { name: "Escudeiro Ágil",          el: "Luz",    img: "assets/cards/escudeiro_agil.png" },
    lobo_sombras:              { name: "Lobo Sombrio",            el: "Sombra", img: "assets/cards/lobo_sombras.png" },
    guardiao_pedra:            { name: "Guardião Pedra",          el: "Pedra",  img: "assets/cards/guardiao_pedra.png" },
    arqueiro_elfico:           { name: "Arqueiro Élfico",         el: "Planta", img: "assets/cards/arqueiro_elfico.png" },
    cavaleiro_solar:           { name: "Cavaleiro Solar",         el: "Luz",    img: "assets/cards/cavaleiro_solar.png" },
    dragao_rubro:              { name: "Dragão Rubro",            el: "Fogo",   img: "assets/cards/dragao_rubro.png" },
    raio_arcano:               { name: "Raio Arcano",             el: "Raio",   img: "assets/cards/raio_arcano.png" },
    pocao_vital:               { name: "Bênção Divina",           el: "Luz",    img: "assets/cards/pocao_vital.png" },
    espada_solar:              { name: "Espada Solar",            el: "Luz",    img: "assets/cards/espada_solar.png" },
    escudo_runico:             { name: "Escudo Rúnico",           el: "Pedra",  img: "assets/cards/escudo_runico.png" },
    campo_vulcao:              { name: "Campo Vulcão",            el: "Fogo",   img: "assets/cards/campo_vulcao.png" },
    campo_floresta:            { name: "Campo Floresta",          el: "Planta", img: "assets/cards/campo_floresta.png" },
    onda_arcana:               { name: "Onda Arcana",             el: "Água",   img: "assets/cards/onda_arcana.png" },
    campo_oceano:              { name: "Campo Oceano",            el: "Água",   img: "assets/cards/campo_oceano.png" },

    // Expansão 8 Elementos
    raposa_faisca:             { name: "Raposa Faísca",           el: "Raio",   img: "assets/cards/raposa_faisca.png" },
    golem_cascalho:            { name: "Golem de Cascalho",       el: "Pedra",  img: "assets/cards/golem_cascalho.png" },
    serpente_mares:            { name: "Serpente das Marés",      el: "Água",   img: "assets/cards/serpente_mares.png" },
    corvo_penumbra:            { name: "Corvo da Penumbra",       el: "Sombra", img: "assets/cards/corvo_penumbra.png" },
    treant_anciao:             { name: "Treant Ancião",           el: "Planta", img: "assets/cards/treant_anciao.png" },
    salamandra_brasa:          { name: "Salamandra Brasa",        el: "Fogo",   img: "assets/cards/salamandra_brasa.png" },
    grifo_tempestuoso:         { name: "Grifo Tempestuoso",       el: "Vento",  img: "assets/cards/grifo_tempestuoso.png" },
    fenix_aurora:              { name: "Fênix da Aurora",         el: "Luz",    img: "assets/cards/fenix_aurora.png" },

    // 16 Fusões Exclusivas
    fusion_dragao_trovao:      { name: "Dragão do Trovão",        el: "Raio",   img: "assets/cards/fusion_dragao_trovao.png" },
    fusion_paladino_celestial: { name: "Paladino Celestial",      el: "Luz",    img: "assets/cards/fusion_paladino_celestial.png" },
    fusion_lobo_chamas:        { name: "Lobo das Chamas",         el: "Fogo",   img: "assets/cards/fusion_lobo_chamas.png" },
    fusion_cavaleiro_sombrio:  { name: "Cavaleiro Sombrio",       el: "Sombra", img: "assets/cards/fusion_cavaleiro_sombrio.png" },
    fusion_colosso_runico:     { name: "Colosso Rúnico",          el: "Pedra",  img: "assets/cards/fusion_colosso_runico.png" },
    fusion_sentinela_elfico:   { name: "Sentinela Élfico",        el: "Planta", img: "assets/cards/fusion_sentinela_elfico.png" },
    fusao_tita_tempestade:     { name: "Titã da Tempestade",      el: "Raio",   img: "assets/cards/fusao_tita_tempestade.png" },
    fusao_leviata_mar_vermelho:{ name: "Leviatã do Mar Vermelho", el: "Água",   img: "assets/cards/fusao_leviata_mar_vermelho.png" },
    fusao_dragao_ventos:       { name: "Dragão dos Ventos",       el: "Vento",  img: "assets/cards/fusao_dragao_ventos.png" },
    fusao_dragao_eclipse:      { name: "Dragão do Eclipse",       el: "Sombra", img: "assets/cards/fusao_dragao_eclipse.png" },
    fusao_serafim_aurora:      { name: "Serafim da Aurora",       el: "Luz",    img: "assets/cards/fusao_serafim_aurora.png" },
    fusao_kraken_abissal:      { name: "Kraken Abissal",          el: "Água",   img: "assets/cards/fusao_kraken_abissal.png" },
    fusao_lobo_relampago:      { name: "Lobo Relâmpago",          el: "Raio",   img: "assets/cards/fusao_lobo_relampago.png" },
    fusao_tita_obsidiana:      { name: "Titã de Obsidiana",       el: "Pedra",  img: "assets/cards/fusao_tita_obsidiana.png" },
    fusao_guardiao_floresta:   { name: "Guardião da Floresta",    el: "Planta", img: "assets/cards/fusao_guardiao_floresta.png" },
    fusao_fera_vulcanica:      { name: "Fera Vulcânica",          el: "Fogo",   img: "assets/cards/fusao_fera_vulcanica.png" }
  },

  FUSIONS: [
    // Lendárias
    { result: "fusao_tita_tempestade",     tier: "legendary", tierLabel: "Fusão Lendária", stats: "2900 / 2400", el: "Raio",
      pairs: [["raposa_faisca", "raio_arcano"], ["grifo_tempestuoso", "raio_arcano"]] },
    { result: "fusion_dragao_trovao",      tier: "legendary", tierLabel: "Fusão Lendária", stats: "2800 / 2100", el: "Raio",
      pairs: [["dragao_rubro", "raio_arcano"]] },
    { result: "fusao_kraken_abissal",      tier: "legendary", tierLabel: "Fusão Lendária", stats: "2800 / 2350", el: "Água",
      pairs: [["serpente_mares", "onda_arcana"], ["serpente_mares", "guardiao_pedra"]] },
    { result: "fusao_serafim_aurora",      tier: "legendary", tierLabel: "Fusão Lendária", stats: "2750 / 2500", el: "Luz",
      pairs: [["fenix_aurora", "pocao_vital"], ["fenix_aurora", "espada_solar"]] },
    { result: "fusao_dragao_ventos",       tier: "legendary", tierLabel: "Fusão Lendária", stats: "2650 / 2200", el: "Vento",
      pairs: [["grifo_tempestuoso", "dragao_rubro"], ["grifo_tempestuoso", "fenix_aurora"]] },
    { result: "fusao_dragao_eclipse",      tier: "legendary", tierLabel: "Fusão Lendária", stats: "2550 / 2100", el: "Sombra",
      pairs: [["corvo_penumbra", "dragao_rubro"], ["corvo_penumbra", "fenix_aurora"]] },
    { result: "fusion_paladino_celestial", tier: "legendary", tierLabel: "Fusão Lendária", stats: "2500 / 2400", el: "Luz",
      pairs: [["cavaleiro_solar", "pocao_vital"], ["cavaleiro_solar", "espada_solar"]] },

    // Épicas
    { result: "fusao_fera_vulcanica",      tier: "epic", tierLabel: "Fusão Épica", stats: "2450 / 1900", el: "Fogo",
      pairs: [["salamandra_brasa", "dragao_rubro"], ["salamandra_brasa", "campo_vulcao"]] },
    { result: "fusao_tita_obsidiana",      tier: "epic", tierLabel: "Fusão Épica", stats: "2350 / 2500", el: "Pedra",
      pairs: [["golem_cascalho", "guardiao_pedra"], ["golem_cascalho", "salamandra_brasa"]] },
    { result: "fusao_leviata_mar_vermelho",tier: "epic", tierLabel: "Fusão Épica", stats: "2300 / 1900", el: "Água",
      pairs: [["serpente_mares", "dragao_rubro"], ["serpente_mares", "salamandra_brasa"]] },
    { result: "fusion_sentinela_elfico",   tier: "epic", tierLabel: "Fusão Épica", stats: "2300 / 1600", el: "Planta",
      pairs: [["arqueiro_elfico", "cavaleiro_solar"], ["grifo_tempestuoso", "arqueiro_elfico"]] },
    { result: "fusao_guardiao_floresta",   tier: "epic", tierLabel: "Fusão Épica", stats: "2200 / 2600", el: "Planta",
      pairs: [["treant_anciao", "escudo_runico"], ["treant_anciao", "campo_floresta"]] },
    { result: "fusion_lobo_chamas",        tier: "epic", tierLabel: "Fusão Épica", stats: "2200 / 1700", el: "Fogo",
      pairs: [["lobo_sombras", "dragao_rubro"], ["lobo_sombras", "salamandra_brasa"]] },
    { result: "fusao_lobo_relampago",      tier: "epic", tierLabel: "Fusão Épica", stats: "2150 / 1650", el: "Raio",
      pairs: [["raposa_faisca", "lobo_sombras"], ["lobo_sombras", "raio_arcano"]] },
    { result: "fusion_cavaleiro_sombrio",  tier: "epic", tierLabel: "Fusão Épica", stats: "2100 / 1800", el: "Sombra",
      pairs: [["corvo_penumbra", "cavaleiro_solar"], ["lobo_sombras", "cavaleiro_solar"]] },
    { result: "fusion_colosso_runico",     tier: "epic", tierLabel: "Fusão Épica", stats: "1700 / 2700", el: "Pedra",
      pairs: [["guardiao_pedra", "escudo_runico"], ["golem_cascalho", "escudo_runico"]] },

    // Fusões em Escada
    { result: "fenix_aurora",      tier: "ladder", tierLabel: "Fusão em Escada", stats: "2400 / 1800", el: "Luz",
      pairs: [["salamandra_brasa", "cavaleiro_solar"], ["salamandra_brasa", "espada_solar"]] },
    { result: "cavaleiro_solar",   tier: "ladder", tierLabel: "Fusão em Escada", stats: "1900 / 1600", el: "Luz",
      pairs: [["escudeiro_agil", "espada_solar"], ["escudeiro_agil", "pocao_vital"]] },
    { result: "grifo_tempestuoso", tier: "ladder", tierLabel: "Fusão em Escada", stats: "1900 / 1200", el: "Vento",
      pairs: [["raposa_faisca", "arqueiro_elfico"], ["raposa_faisca", "escudeiro_agil"]] },
    { result: "treant_anciao",     tier: "ladder", tierLabel: "Fusão em Escada", stats: "1300 / 2000", el: "Planta",
      pairs: [["arqueiro_elfico", "guardiao_pedra"], ["arqueiro_elfico", "golem_cascalho"]] }
  ]
};
