//    ========================================================================
//    JAVASCRIPT PURO E AUTOCONTIDO
//    ========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // ======================================================================
  // 1. BANCO DE DADOS DE SIGLAS, ARMAS, ARMADURAS, ITENS E MAGIAS
  // ======================================================================
  const acronyms = [
    {
      code: "CA",
      full: "Classe de Armadura",
      cat: "Combate",
      desc: "Número-alvo que o inimigo precisa igualar ou superar em 1d20 + BA para acertar você. Base = 10 + Mod. DES + Armadura + Escudo.",
    },
    {
      code: "PV",
      full: "Pontos de Vida",
      cat: "Combate",
      desc: "Sua vitalidade. Ao chegar a 0 PV, cai inconsciente e precisa rolar 1d20 ≤ JPC no próximo turno para estabilizar com 1 PV.",
    },
    {
      code: "MV",
      full: "Movimento",
      cat: "Exploração",
      desc: "Quantos metros você anda por rodada em combate (9m padrão para humanos/elfos; 6m para anões/halflings ou armadura pesada).",
    },
    {
      code: "JP",
      full: "Jogada de Proteção",
      cat: "Resistência",
      desc: "Sua defesa contra armadilhas, venenos e magias. Role 1d20 tentando tirar IGUAL OU MENOR (≤) ao valor na ficha.",
    },
    {
      code: "JPD",
      full: "Jogada de Proteção de Destreza",
      cat: "Resistência",
      desc: "Role 1d20 ≤ JPD para esquivar de explosões (Bola de Fogo), dardos, sopros de dragão e quedas.",
    },
    {
      code: "JPC",
      full: "Jogada de Proteção de Constituição",
      cat: "Resistência",
      desc: "Role 1d20 ≤ JPC para resistir a venenos, doenças, paralisia e para sobreviver ao cair a 0 PV.",
    },
    {
      code: "JPS",
      full: "Jogada de Proteção de Sabedoria",
      cat: "Resistência",
      desc: "Role 1d20 ≤ JPS para resistir a controle mental, ilusões, encantamentos e medo mágico.",
    },
    {
      code: "BA",
      full: "Bônus de Ataque",
      cat: "Combate",
      desc: "Bônus base da sua classe e nível somado no d20 de ataque.",
    },
    {
      code: "BAC",
      full: "Bônus de Ataque Corpo a Corpo",
      cat: "Combate",
      desc: "BA + Modificador de Força (FOR). Usado em espadas, machados, maças e lanças em contato.",
    },
    {
      code: "BAD",
      full: "Bônus de Ataque à Distância",
      cat: "Combate",
      desc: "BA + Modificador de Destreza (DES). Usado em arcos, bestas, fundas e arremessos.",
    },
    {
      code: "DV",
      full: "Dados de Vida",
      cat: "Classe",
      desc: "Dado usado para rolar seus PV máximos (Guerreiro d10, Clérigo d8, Ladrão d6, Mago d4).",
    },
    {
      code: "FOR",
      full: "Força",
      cat: "Atributos",
      desc: "Soma no BAC, no dano corpo a corpo e define quanto peso você carrega.",
    },
    {
      code: "DES",
      full: "Destreza",
      cat: "Atributos",
      desc: "Altera sua CA, soma no BAD e ajuda a vencer a Iniciativa.",
    },
    {
      code: "CON",
      full: "Constituição",
      cat: "Atributos",
      desc: "Soma nos seus PV a cada nível e nos PV curados durante descansos.",
    },
    {
      code: "INT",
      full: "Inteligência",
      cat: "Atributos",
      desc: "Define idiomas extras e magias adicionais de Mago.",
    },
    {
      code: "SAB",
      full: "Sabedoria",
      cat: "Atributos",
      desc: "Define magias adicionais de Clérigo e pode substituir DES na Iniciativa.",
    },
    {
      code: "CAR",
      full: "Carisma",
      cat: "Atributos",
      desc: "Modifica reações de NPCs/monstros e número de seguidores.",
    },
    {
      code: "PO",
      full: "Peças de Ouro",
      cat: "Moedas",
      desc: "Moeda principal de aventureiros. 1 PO = 10 PP/PL = 100 PC. Cada 1 PO trazida da masmorra vale 1 XP.",
    },
    {
      code: "PE",
      full: "Peças de Electro",
      cat: "Moedas",
      desc: "Moeda antiga de liga de ouro e prata. 2 PE = 1 PO.",
    },
    {
      code: "PP / PL",
      full: "Peças de Prata",
      cat: "Moedas",
      desc: "Moeda intermediária. 10 PP = 1 PO.",
    },
    {
      code: "PC",
      full: "Peças de Cobre",
      cat: "Moedas",
      desc: "Moeda de menor valor. 100 PC = 1 PO.",
    },
    {
      code: "XP",
      full: "Pontos de Experiência",
      cat: "Evolução",
      desc: "Pontos acumulados com tesouros resgatados e monstros derrotados para subir de nível.",
    },
    {
      code: "R",
      full: "Magia Reversa",
      cat: "Magia",
      desc: "Magia que pode ser preparada com efeito oposto (ex: Curar / Causar Ferimentos).",
    },
    {
      code: "I",
      full: "Magia de Ilusionista",
      cat: "Magia",
      desc: "Magia exclusiva recebida gratuitamente pela especialização Ilusionista.",
    },
    {
      code: "N",
      full: "Magia de Necromante",
      cat: "Magia",
      desc: "Magia exclusiva recebida gratuitamente pela especialização Necromante.",
    },
  ];

  const weapons = [
    {
      name: "Adaga",
      cat: "Corpo a Corpo / Leve",
      dmg: "1d4",
      range: "3/6m",
      weight: "1 kg",
      price: "2 PO",
      notes: "Pode ser arremessada; permitida a Magos e Ladrões.",
    },
    {
      name: "Bordão / Cajado",
      cat: "Corpo a Corpo / Impacto",
      dmg: "1d6",
      range: "—",
      weight: "2 kg",
      price: "1 PO",
      notes: "Duas mãos; permitida a Magos e Clérigos.",
    },
    {
      name: "Maça / Clava",
      cat: "Corpo a Corpo / Impacto",
      dmg: "1d6",
      range: "—",
      weight: "2,5 kg",
      price: "8 PO",
      notes: "Arma clássica de Clérigos (sem corte).",
    },
    {
      name: "Espada Curta",
      cat: "Corpo a Corpo / Leve",
      dmg: "1d6",
      range: "—",
      weight: "1,5 kg",
      price: "6 PO",
      notes: "Perfuração; ótima para Ladrões e Elfos.",
    },
    {
      name: "Espada Longa",
      cat: "Corpo a Corpo / Versátil",
      dmg: "1d8",
      range: "—",
      weight: "2 kg",
      price: "10 PO",
      notes: "Causa 1d10 se usada com as duas mãos (sem escudo).",
    },
    {
      name: "Espada Montante",
      cat: "Corpo a Corpo / Pesada",
      dmg: "1d12",
      range: "—",
      weight: "5 kg",
      price: "40 PO",
      notes: "Exige duas mãos; alto dano para Guerreiros.",
    },
    {
      name: "Lança",
      cat: "Corpo a Corpo / Haste",
      dmg: "1d6",
      range: "6/12m",
      weight: "2 kg",
      price: "3 PO",
      notes: "Pode ser arremessada ou usada em segunda fileira.",
    },
    {
      name: "Machado de Batalha",
      cat: "Corpo a Corpo / Versátil",
      dmg: "1d8",
      range: "—",
      weight: "3 kg",
      price: "10 PO",
      notes: "Causa 1d10 em duas mãos; favorita de Anões e Bárbaros.",
    },
    {
      name: "Martelo de Guerra",
      cat: "Corpo a Corpo / Impacto",
      dmg: "1d8",
      range: "—",
      weight: "2,5 kg",
      price: "10 PO",
      notes: "Impacto pesado; permitida a Clérigos.",
    },
    {
      name: "Arco Curto",
      cat: "Distância",
      dmg: "1d6",
      range: "18/36m",
      weight: "1 kg",
      price: "15 PO",
      notes: "Exige duas mãos; usa aljava com flechas.",
    },
    {
      name: "Arco Longo",
      cat: "Distância",
      dmg: "1d8",
      range: "24/48m",
      weight: "1,5 kg",
      price: "40 PO",
      notes:
        "Longo alcance; restrito a Guerreiros, Arqueiros, Rangers e Elfos.",
    },
    {
      name: "Besta Leve",
      cat: "Distância",
      dmg: "1d8",
      range: "18/36m",
      weight: "2,5 kg",
      price: "25 PO",
      notes: "Gasta ação de movimento para recarregar virote.",
    },
    {
      name: "Funda",
      cat: "Distância / Impacto",
      dmg: "1d4",
      range: "12/24m",
      weight: "0,2 kg",
      price: "1 PO",
      notes: "Barata e leve; permitida a Clérigos e Halflings.",
    },
  ];

  const armors = [
    {
      name: "Sem Armadura",
      bonus: "+0",
      pen: "0",
      weight: "1 kg",
      price: "1 PO",
      notes: "CA = 10 + Mod. DES. Obrigatório para Magos conjurarem.",
    },
    {
      name: "Armadura Acolchoada",
      bonus: "+1",
      pen: "0",
      weight: "4 kg",
      price: "5 PO",
      notes: "Leve; não atrapalha furtividade.",
    },
    {
      name: "Armadura de Couro",
      bonus: "+2",
      pen: "0",
      weight: "7 kg",
      price: "10 PO",
      notes: "Leve; padrão de Ladrões, Bardos e Druidas.",
    },
    {
      name: "Couro Batido",
      bonus: "+3",
      pen: "-1",
      weight: "10 kg",
      price: "25 PO",
      notes: "Leve reforçada com rebites metálicos.",
    },
    {
      name: "Brunea (Escamas)",
      bonus: "+4",
      pen: "-2",
      weight: "15 kg",
      price: "50 PO",
      notes: "Média; excelente custo-benefício inicial.",
    },
    {
      name: "Cota de Malha",
      bonus: "+5",
      pen: "-2",
      weight: "18 kg",
      price: "75 PO",
      notes: "Média; favorita de Clérigos e Guerreiros.",
    },
    {
      name: "Armadura de Placas",
      bonus: "+6",
      pen: "-3",
      weight: "22 kg",
      price: "200 PO",
      notes: "Pesada; reduz seu Movimento (MV) em 3m.",
    },
    {
      name: "Armadura Completa",
      bonus: "+8",
      pen: "-4",
      weight: "30 kg",
      price: "600 PO",
      notes: "Pesada máxima; reduz Movimento (MV) em 3m.",
    },
    {
      name: "Escudo Pequeno",
      bonus: "+1",
      pen: "0",
      weight: "2 kg",
      price: "5 PO",
      notes: "Soma +1 na CA frontal.",
    },
    {
      name: "Escudo Grande",
      bonus: "+2",
      pen: "-1",
      weight: "5 kg",
      price: "15 PO",
      notes: "Soma +2 na CA frontal; ocupa uma mão.",
    },
  ];

  const gear = [
    {
      name: "Mochila de Couro",
      weight: "1 kg",
      price: "2 PO",
      desc: "Carrega até 15 kg de equipamentos e tesouros.",
    },
    {
      name: "Tochas (pacote com 6)",
      weight: "3 kg",
      price: "1 PO",
      desc: "Cada tocha ilumina 9m por 1 hora (6 turnos).",
    },
    {
      name: "Lanterna Furta-Fogo + Óleo",
      weight: "1,5 kg",
      price: "12 PO",
      desc: "Ilumina em cone por 4 horas (24 turnos) por frasco de óleo (2 PO).",
    },
    {
      name: "Corda de Cânhamo (15m)",
      weight: "2,5 kg",
      price: "1 PO",
      desc: "Essencial para escalar fossos, amarrar prisioneiros e descer abismos.",
    },
    {
      name: "Pé de Cabra",
      weight: "2,5 kg",
      price: "2 PO",
      desc: "Concede vantagem (Teste Fácil) para abrir baús e portas emperradas.",
    },
    {
      name: "Vara de Madeira (3m)",
      weight: "2 kg",
      price: "1 PO",
      desc: "Clássica ferramenta OSR para cutucar pisos falsos e armadilhas à distância.",
    },
    {
      name: "Rações de Viagem (7 dias)",
      weight: "3,5 kg",
      price: "5 PO",
      desc: "Comida seca preservada para expedições longas.",
    },
    {
      name: "Odre de Água / Vinho",
      weight: "2 kg",
      price: "1 PO",
      desc: "Capacidade para 2 litros de líquido (cheio).",
    },
    {
      name: "Gazuas de Ladrão",
      weight: "0,5 kg",
      price: "25 PO",
      desc: "Necessárias para usar o talento Arrombar Fechaduras.",
    },
    {
      name: "Símbolo Sagrado",
      weight: "0,5 kg",
      price: "10 PO",
      desc: "Necessário para Clérigos e Paladinos Afastarem Mortos-Vivos.",
    },
    {
      name: "Aljava + 20 Flechas/Virotes",
      weight: "1,5 kg",
      price: "5 PO",
      desc: "Munição padrão para arcos ou bestas.",
    },
    {
      name: "Poção de Cura (Mercado)",
      weight: "0,2 kg",
      price: "50 PO",
      desc: "Recupera 1d6+1 PV ao ser bebida (ação).",
    },
  ];

  const spells = [
    // --- ARCANAS 1º CÍRCULO ---
    {
      name: "Mísseis Mágicos",
      trad: "Arcana",
      circle: "1",
      range: "36m",
      dur: "Instantânea",
      jp: "Nenhuma",
      desc: "Dispara dardos de energia que acertam automaticamente (1d4+1 de dano cada). Ganha +2 dardos a cada 2 níveis ímpares (3 dardos no 3º nível, 5 no 5º).",
    },
    {
      name: "Sono",
      trad: "Arcana",
      circle: "1",
      range: "36m",
      dur: "4d4 turnos",
      jp: "Nenhuma",
      desc: "Coloca 2d8 Dados de Vida (DV) de criaturas de até 4+1 DV em sono profundo (começando pelas mais fracas). Alvos dormindo podem ser executados.",
    },
    {
      name: "Enfeitiçar Pessoas",
      trad: "Arcana",
      circle: "1",
      range: "36m",
      dur: "Especial",
      jp: "JPS anula",
      desc: "Faz um humanoide considerar o conjurador seu melhor amigo e aliado fiel. Direito a nova JPS periodicamente conforme a Inteligência do alvo.",
    },
    {
      name: "Escudo Arcano",
      trad: "Arcana",
      circle: "1",
      range: "Pessoal",
      dur: "2 turnos",
      jp: "Nenhuma",
      desc: "Cria barreira invisível que garante CA 17 contra ataques à distância, CA 15 contra corpo a corpo e bloqueia Mísseis Mágicos.",
    },
    {
      name: "Luz (R: Escuridão)",
      trad: "Arcana",
      circle: "1",
      range: "36m",
      dur: "6 turnos +1/nv",
      jp: "JPD (nos olhos)",
      desc: "Cria esfera brilhante de 4,5m de raio (ilumina como tocha). Reversa (Escuridão): cria breu mágico que cega quem estiver dentro.",
    },
    {
      name: "Detectar Magia",
      trad: "Arcana",
      circle: "1",
      range: "18m",
      dur: "2 turnos",
      jp: "Nenhuma",
      desc: "Faz objetos, portas, criaturas ou áreas encantadas brilharem com uma aura azulada visível ao conjurador.",
    },
    {
      name: "Ler Idiomas",
      trad: "Arcana",
      circle: "1",
      range: "Pessoal",
      dur: "2 turnos",
      jp: "Nenhuma",
      desc: "Permite ler e compreender qualquer idioma escrito, mapas antigos ou códigos mundanos.",
    },
    {
      name: "Disco Flutuante",
      trad: "Arcana",
      circle: "1",
      range: "1,8m",
      dur: "6 turnos",
      jp: "Nenhuma",
      desc: "Plataforma invisível flutuante que segue o mago carregando até 250 kg de tesouros ou equipamentos.",
    },
    {
      name: "Mãos Flamejantes",
      trad: "Arcana",
      circle: "1",
      range: "Cone 1,5m",
      dur: "Instantânea",
      jp: "JPD metade",
      desc: "Leque de chamas irrompe dos dedos causando 1d3 + 1 por nível de dano de fogo em todos à frente.",
    },
    {
      name: "Trancar Portal",
      trad: "Arcana",
      circle: "1",
      range: "3m",
      dur: "Permanente",
      jp: "Nenhuma",
      desc: "Tranca magicamente qualquer porta, baú ou portão.",
    },

    // --- ARCANAS 2º CÍRCULO ---
    {
      name: "Invisibilidade",
      trad: "Arcana",
      circle: "2",
      range: "72m",
      dur: "Permanente*",
      jp: "Nenhuma",
      desc: "Torna uma criatura ou objeto completamente invisível até que o alvo ataque ou conjure uma magia.",
    },
    {
      name: "Teia",
      trad: "Arcana",
      circle: "2",
      range: "3m",
      dur: "48 turnos",
      jp: "JPD evita",
      desc: "Preenche área de 3×3×3m com teias pegajosas e inflamáveis que prendem inimigos.",
    },
    {
      name: "Imagem Espelhada",
      trad: "Arcana",
      circle: "2",
      range: "Pessoal",
      dur: "6 turnos",
      jp: "Nenhuma",
      desc: "Cria 1d4 cópias ilusórias idênticas ao mago ao seu redor; ataques inimigos atingem uma cópia primeiro.",
    },
    {
      name: "Levitação",
      trad: "Arcana",
      circle: "2",
      range: "Pessoal",
      dur: "6 turnos +1/nv",
      jp: "Nenhuma",
      desc: "Permite flutuar verticalmente (subir e descer até 6m por rodada).",
    },
    {
      name: "Abrir",
      trad: "Arcana",
      circle: "2",
      range: "18m",
      dur: "Instantânea",
      jp: "Nenhuma",
      desc: "Destranca qualquer porta emperrada, fechadura, algema ou Trancar Portal automaticamente.",
    },
    {
      name: "Patas de Aranha",
      trad: "Arcana",
      circle: "2",
      range: "Toque",
      dur: "6 turnos +1/nv",
      jp: "Nenhuma",
      desc: "Permite caminhar livremente por paredes verticais e tetos.",
    },
    {
      name: "Força Fantasmagórica",
      trad: "Arcana",
      circle: "2",
      range: "72m",
      dur: "Concentração",
      jp: "JPS desacredita",
      desc: "Cria ilusão visual complexa (monstro, muralha, fosso) escolhida pelo mago.",
    },
    {
      name: "Localizar Objetos",
      trad: "Arcana",
      circle: "2",
      range: "18m + 3m/nv",
      dur: "2 turnos",
      jp: "Nenhuma",
      desc: "Indica a direção exata de um objeto conhecido ou tipo comum de item dentro do alcance.",
    },

    // --- ARCANAS 3º CÍRCULO ---
    {
      name: "Bola de Fogo",
      trad: "Arcana",
      circle: "3",
      range: "72m",
      dur: "Instantânea",
      jp: "JPD metade",
      desc: "Explosão flamejante com 6m de raio que causa 1d6 de dano de fogo por nível do conjurador em todos na área.",
    },
    {
      name: "Relâmpago",
      trad: "Arcana",
      circle: "3",
      range: "54m",
      dur: "Instantânea",
      jp: "JPD metade",
      desc: "Raio elétrico de 18m × 1,5m que causa 1d6 por nível e rebate em paredes de pedra.",
    },
    {
      name: "Voar",
      trad: "Arcana",
      circle: "3",
      range: "Toque",
      dur: "1d6 turnos +1/nv",
      jp: "Nenhuma",
      desc: "Concede voo livre em qualquer direção com Movimento de 18m por rodada.",
    },
    {
      name: "Dissipar Magia",
      trad: "Arcana",
      circle: "3",
      range: "36m",
      dur: "Instantânea",
      jp: "Especial",
      desc: "Anula magias ativas numa área de 6×6×6m.",
    },
    {
      name: "Velocidade",
      trad: "Arcana",
      circle: "3",
      range: "72m",
      dur: "3 turnos",
      jp: "Nenhuma",
      desc: "Acelera aliados: dobra o Movimento e concede o dobro de ataques físicos por rodada.",
    },
    {
      name: "Lentidão",
      trad: "Arcana",
      circle: "3",
      range: "72m",
      dur: "3 turnos",
      jp: "JPS anula",
      desc: "Desacelera inimigos: reduz Movimento pela metade, impõe -2 na CA e ataque.",
    },
    {
      name: "Proteção contra Projéteis",
      trad: "Arcana",
      circle: "3",
      range: "9m",
      dur: "12 turnos",
      jp: "Nenhuma",
      desc: "Torna o alvo completamente imune a flechas, virotes e dardos não mágicos.",
    },

    // --- ARCANAS 4º E 5º CÍRCULO ---
    {
      name: "Pele Rochosa",
      trad: "Arcana",
      circle: "4",
      range: "Toque",
      dur: "Especial",
      jp: "Nenhuma",
      desc: "Endurece a pele do alvo como granito, bloqueando completamente 1d4 + 1 por 2 níveis de ataques físicos.",
    },
    {
      name: "Porta Dimensional",
      trad: "Arcana",
      circle: "4",
      range: "3m",
      dur: "Instantânea",
      jp: "Nenhuma",
      desc: "Teletransporta instantaneamente o conjurador para qualquer ponto a até 108 metros.",
    },
    {
      name: "Tempestade Glacial",
      trad: "Arcana",
      circle: "4",
      range: "36m",
      dur: "1 rodada",
      jp: "Nenhuma",
      desc: "Chuva de blocos de gelo em área de 6×6m que causa 3d10 de dano automático.",
    },
    {
      name: "Muralha de Fogo",
      trad: "Arcana",
      circle: "4",
      range: "18m",
      dur: "Concentração",
      jp: "Nenhuma",
      desc: "Cria cortina de chamas opaca de até 18m que causa 2d6 de dano a quem atravessar.",
    },
    {
      name: "Cone de Frio",
      trad: "Arcana",
      circle: "5",
      range: "Cone 18m",
      dur: "Instantânea",
      jp: "JPD metade",
      desc: "Cone glacial de 18m que causa 1d6 de dano de frio por nível.",
    },
    {
      name: "Teletransporte",
      trad: "Arcana",
      circle: "5",
      range: "3m",
      dur: "Instantânea",
      jp: "Nenhuma",
      desc: "Transporta o mago e aliados tocados para qualquer distância no mundo.",
    },
    {
      name: "Muralha de Pedra",
      trad: "Arcana",
      circle: "5",
      range: "18m",
      dur: "Permanente",
      jp: "Nenhuma",
      desc: "Cria parede sólida de rocha maciça para selar passagens ou criar pontes.",
    },
    {
      name: "Animar Mortos",
      trad: "Arcana",
      circle: "5",
      range: "3m",
      dur: "Permanente",
      jp: "Nenhuma",
      desc: "Ergue esqueletos ou zumbis a partir de cadáveres sob seu comando.",
    },

    // --- ARCANAS 6º+ CÍRCULO ---
    {
      name: "Desintegrar",
      trad: "Arcana",
      circle: "6+",
      range: "18m",
      dur: "Instantânea",
      jp: "JPC anula",
      desc: "[6º Círculo] Raio verde que transforma criatura ou objeto em pó fino se falhar na JPC.",
    },
    {
      name: "Globo de Invulnerabilidade",
      trad: "Arcana",
      circle: "6+",
      range: "Pessoal",
      dur: "1 rodada/nv",
      jp: "Nenhuma",
      desc: "[6º Círculo] Esfera ao redor do mago que bloqueia qualquer magia de 1º a 4º círculo.",
    },
    {
      name: "Chuva de Meteoros",
      trad: "Arcana",
      circle: "6+",
      range: "72m",
      dur: "Instantânea",
      jp: "JPD metade",
      desc: "[9º Círculo] Invoca 4 meteoros explosivos de 10d6 de dano de fogo cada.",
    },
    {
      name: "Desejo",
      trad: "Arcana",
      circle: "6+",
      range: "Ilimitado",
      dur: "Especial",
      jp: "Especial",
      desc: "[9º Círculo] Altera a própria realidade, ressuscita mortos ou desfaz maldições.",
    },

    // --- DIVINAS (CLÉRIGO) 1º CÍRCULO ---
    {
      name: "Curar Ferimentos Leves (R)",
      trad: "Divina",
      circle: "1",
      range: "Toque",
      dur: "Instantânea",
      jp: "Nenhuma",
      desc: "Cura 1d6 + 1 Pontos de Vida de uma criatura viva. Reversa (Causar Ferimentos Leves): causa 1d6+1 de dano.",
    },
    {
      name: "Bênção (R: Perdição)",
      trad: "Divina",
      circle: "1",
      range: "18m",
      dur: "6 turnos",
      jp: "Nenhuma",
      desc: "Concede +1 nas jogadas de ataque e +1 nos testes de Moral para aliados em 6×6m. Reversa: impõe -1 aos inimigos.",
    },
    {
      name: "Proteção contra o Mal",
      trad: "Divina",
      circle: "1",
      range: "Pessoal",
      dur: "12 turnos",
      jp: "Nenhuma",
      desc: "Aura sagrada que impõe -2 nos ataques de criaturas malignas/invocadas e impede possessão.",
    },
    {
      name: "Comando",
      trad: "Divina",
      circle: "1",
      range: "9m",
      dur: "1 rodada",
      jp: "JPS (6+ DV)",
      desc: 'Ordena uma palavra imperativa ("Pare", "Caia", "Fuja", "Durma") obedecida por 1 rodada.',
    },
    {
      name: "Detectar o Mal",
      trad: "Divina",
      circle: "1",
      range: "36m",
      dur: "6 turnos",
      jp: "Nenhuma",
      desc: "Revela auras malignas, armadilhas amaldiçoadas e mortos-vivos ocultos.",
    },
    {
      name: "Purificar Alimentos (R)",
      trad: "Divina",
      circle: "1",
      range: "3m",
      dur: "Permanente",
      jp: "Nenhuma",
      desc: "Remove venenos e podridão de comida e água para até 12 pessoas.",
    },
    {
      name: "Santuário",
      trad: "Divina",
      circle: "1",
      range: "Toque",
      dur: "2 rodadas +1/nv",
      jp: "JPS anula",
      desc: "Inimigos precisam passar numa JPS para atacar o protegido; quebra se ele atacar.",
    },
    {
      name: "Luz (R: Escuridão)",
      trad: "Divina",
      circle: "1",
      range: "36m",
      dur: "12 turnos",
      jp: "JPD (nos olhos)",
      desc: "Ilumina área de 4,5m de raio como tocha (dura o dobro da versão arcana).",
    },

    // --- DIVINAS (CLÉRIGO) 2º CÍRCULO ---
    {
      name: "Imobilizar Pessoas",
      trad: "Divina",
      circle: "2",
      range: "54m",
      dur: "9 turnos",
      jp: "JPS anula",
      desc: "Paralisa completamente até 1d4 humanoides (ou 1 alvo único com -2 na JPS).",
    },
    {
      name: "Silêncio 4,5m",
      trad: "Divina",
      circle: "2",
      range: "54m",
      dur: "12 turnos",
      jp: "JPS (em criatura)",
      desc: "Esfera de silêncio absoluto de 4,5m: impede passos, barulho e bloqueia conjuração de magias!",
    },
    {
      name: "Auxílio",
      trad: "Divina",
      circle: "2",
      range: "Toque",
      dur: "1 rodada/nv",
      jp: "Nenhuma",
      desc: "Concede +1 no ataque, +1 nas JP e 1d8 Pontos de Vida temporários ao aliado tocado.",
    },
    {
      name: "Encontrar Armadilhas",
      trad: "Divina",
      circle: "2",
      range: "9m",
      dur: "2 turnos",
      jp: "Nenhuma",
      desc: "Faz armadilhas mecânicas ou mágicas no campo de visão brilharem com luz azulada.",
    },
    {
      name: "Resistir ao Fogo",
      trad: "Divina",
      circle: "2",
      range: "9m",
      dur: "2 turnos",
      jp: "Nenhuma",
      desc: "Garante imunidade a calor normal, +2 na JPD contra fogo mágico e reduz dano de fogo pela metade.",
    },

    // --- DIVINAS (CLÉRIGO) 3º CÍRCULO ---
    {
      name: "Curar Ferimentos Graves (R)",
      trad: "Divina",
      circle: "3",
      range: "Toque",
      dur: "Instantânea",
      jp: "Nenhuma",
      desc: "Cura 2d6 + 2 Pontos de Vida. Reversa: causa 2d6+2 de dano.",
    },
    {
      name: "Remover Maldição (R)",
      trad: "Divina",
      circle: "3",
      range: "Toque",
      dur: "Permanente",
      jp: "Nenhuma",
      desc: "Liberta criatura ou objeto de qualquer maldição ou item amaldiçoado preso.",
    },
    {
      name: "Dissipar Magia",
      trad: "Divina",
      circle: "3",
      range: "36m",
      dur: "Instantânea",
      jp: "Especial",
      desc: "Anula encantamentos e efeitos mágicos ativos em área de 6×6×6 metros.",
    },
    {
      name: "Luz Contínua (R)",
      trad: "Divina",
      circle: "3",
      range: "36m",
      dur: "Permanente",
      jp: "JPD (nos olhos)",
      desc: "Cria luz solar permanente em objeto ou local.",
    },
    {
      name: "Oração",
      trad: "Divina",
      circle: "3",
      range: "18m",
      dur: "1 rodada/nv",
      jp: "Nenhuma",
      desc: "Concede +1 em ataques, dano e JP para aliados a até 18m e -1 aos inimigos.",
    },

    // --- DIVINAS (CLÉRIGO) 4º, 5º E 6º+ CÍRCULO ---
    {
      name: "Curar Ferimentos Críticos (R)",
      trad: "Divina",
      circle: "4",
      range: "Toque",
      dur: "Instantânea",
      jp: "Nenhuma",
      desc: "Cura 3d6 + 3 Pontos de Vida de uma só vez. Reversa: causa 3d6+3 de dano.",
    },
    {
      name: "Neutralizar Veneno",
      trad: "Divina",
      circle: "4",
      range: "Toque",
      dur: "Instantânea",
      jp: "Nenhuma",
      desc: "Desintoxica qualquer veneno no corpo (inclusive revivendo quem morreu envenenado há até 10 rodadas).",
    },
    {
      name: "Reviver os Mortos (R)",
      trad: "Divina",
      circle: "5",
      range: "9m",
      dur: "Instantânea",
      jp: "Nenhuma",
      desc: "Traz de volta à vida um aliado morto há até 4 dias por nível do clérigo.",
    },
    {
      name: "Coluna de Chamas",
      trad: "Divina",
      circle: "5",
      range: "36m",
      dur: "Instantânea",
      jp: "JPD metade",
      desc: "Pilar vertical de fogo divino que causa 6d6 de dano.",
    },
    {
      name: "Cura Completa (R: Dano)",
      trad: "Divina",
      circle: "6+",
      range: "Toque",
      dur: "Instantânea",
      jp: "Nenhuma",
      desc: "[6º Círculo] Restaura quase todos os PV do alvo e cura cegueira, doenças e loucura.",
    },
    {
      name: "Ressurreição",
      trad: "Divina",
      circle: "6+",
      range: "Toque",
      dur: "Instantânea",
      jp: "Nenhuma",
      desc: "[7º Círculo] Ressuscita completamente qualquer criatura morta há até 10 anos por nível.",
    },
  ];

  // ======================================================================
  // 2. RENDERIZAÇÃO DE TABELAS, MODAL DE SIGLAS E GRIMÓRIO
  // ======================================================================
  function renderTables() {
    const wBody = document.getElementById("weaponsTableBody");
    if (wBody) {
      wBody.innerHTML = weapons
        .map(
          (w) => `
            <tr>
              <td><strong>${w.name}</strong></td>
              <td class="text-muted">${w.cat}</td>
              <td class="mono text-amber">${w.dmg}</td>
              <td class="text-muted">${w.range}</td>
              <td class="mono text-muted">${w.weight}</td>
              <td class="mono">${w.price}</td>
              <td>${w.notes}</td>
            </tr>
          `,
        )
        .join("");
    }

    const aBody = document.getElementById("armorsTableBody");
    if (aBody) {
      aBody.innerHTML = armors
        .map(
          (a) => `
            <tr>
              <td><strong>${a.name}</strong></td>
              <td class="mono text-emerald">${a.bonus}</td>
              <td class="mono text-red">${a.pen}</td>
              <td class="mono text-muted">${a.weight}</td>
              <td class="mono">${a.price}</td>
              <td>${a.notes}</td>
            </tr>
          `,
        )
        .join("");
    }

    const gBody = document.getElementById("gearTableBody");
    if (gBody) {
      gBody.innerHTML = gear
        .map(
          (g) => `
            <tr>
              <td><strong>${g.name}</strong></td>
              <td class="mono text-muted">${g.weight}</td>
              <td class="mono text-amber">${g.price}</td>
              <td>${g.desc}</td>
            </tr>
          `,
        )
        .join("");
    }
  }

  function renderAcronymModal(filter = "") {
    const grid = document.getElementById("modalLegendGrid");
    if (!grid) return;
    const term = filter.toLowerCase().trim();
    const list = acronyms.filter(
      (item) =>
        !term ||
        `${item.code} ${item.full} ${item.cat} ${item.desc}`
          .toLowerCase()
          .includes(term),
    );
    grid.innerHTML = list
      .map(
        (item) => `
          <div class="modal-sigla-card">
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
              <strong class="mono text-amber" style="font-size:0.95rem;">${item.code}</strong>
              <span class="text-muted" style="font-size:0.7rem;">${item.cat}</span>
            </div>
            <div style="font-weight:700; margin-bottom:4px;">${item.full}</div>
            <div class="text-muted" style="font-size:0.76rem;">${item.desc}</div>
          </div>
        `,
      )
      .join("");
  }

  function renderSpells() {
    const tbody = document.getElementById("spellsTableBody");
    const badge = document.getElementById("spellCountBadge");
    if (!tbody || !badge) return;

    const tradFilter = document.getElementById("spellTraditionFilter").value;
    const circleFilter = document.getElementById("spellCircleFilter").value;
    const textFilter = document
      .getElementById("spellTextFilter")
      .value.toLowerCase()
      .trim();
    const globalTerm = document
      .getElementById("globalSearchInput")
      .value.toLowerCase()
      .trim();

    const filtered = spells.filter((s) => {
      if (tradFilter !== "all" && s.trad !== tradFilter) return false;
      if (circleFilter !== "all" && s.circle !== circleFilter) return false;
      const haystack =
        `${s.name} ${s.trad} ${s.circle} ${s.jp} ${s.desc}`.toLowerCase();
      if (textFilter && !haystack.includes(textFilter)) return false;
      if (globalTerm && !haystack.includes(globalTerm)) return false;
      return true;
    });

    badge.textContent = `${filtered.length} Magia${filtered.length === 1 ? "" : "s"}`;

    if (filtered.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="7" class="text-muted" style="text-align:center; padding:16px;">Nenhuma magia encontrada para este filtro.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered
      .map((s) => {
        const tradBadge =
          s.trad === "Arcana"
            ? '<span class="badge-tradition-arcana">🔮 Arcana</span>'
            : '<span class="badge-tradition-divina">✝️ Divina</span>';
        const circleLabel =
          s.circle === "6+" ? "6º – 9º" : `${s.circle}º Círculo`;
        return `
            <tr>
              <td><strong>${s.name}</strong></td>
              <td>${tradBadge}</td>
              <td class="mono text-amber">${circleLabel}</td>
              <td class="text-muted">${s.range}</td>
              <td class="text-muted">${s.dur}</td>
              <td class="mono">${s.jp}</td>
              <td>${s.desc}</td>
            </tr>
          `;
      })
      .join("");
  }

  // ======================================================================
  // 3. NOTIFICAÇÃO TOAST & MODAL DE LEGENDA DE SIGLAS
  // ======================================================================
  let toastTimer = null;
  const toastBox = document.getElementById("toastBox");
  const toastText = document.getElementById("toastText");

  function showToast(msg) {
    if (!toastBox || !toastText) return;
    toastText.textContent = msg;
    toastBox.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastBox.classList.remove("visible"), 5000);
  }

  document.getElementById("closeToastBtn").addEventListener("click", () => {
    toastBox.classList.remove("visible");
  });

  const legendModal = document.getElementById("legendModal");
  document
    .getElementById("openLegendModalBtn")
    .addEventListener("click", () => {
      legendModal.classList.add("open");
    });
  document
    .getElementById("closeLegendModalBtn")
    .addEventListener("click", () => {
      legendModal.classList.remove("open");
    });
  legendModal.addEventListener("click", (e) => {
    if (e.target === legendModal) legendModal.classList.remove("open");
  });
  document
    .getElementById("modalAcronymSearch")
    .addEventListener("input", (e) => {
      renderAcronymModal(e.target.value);
    });

  // ======================================================================
  // 4. NAVEGAÇÃO ENTRE AS 5 ABAS E BUSCA GLOBAL
  // ======================================================================
  let currentTab = "turno";
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  const globalSearchInput = document.getElementById("globalSearchInput");
  const clearGlobalSearchBtn = document.getElementById("clearGlobalSearchBtn");
  const searchBanner = document.getElementById("searchBanner");
  const searchTermLabel = document.getElementById("searchTermLabel");

  function activateTab(tabName) {
    currentTab = tabName;
    tabButtons.forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.tab === tabName),
    );
    tabPanels.forEach((panel) =>
      panel.classList.toggle("active", panel.id === `panel-${tabName}`),
    );
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (globalSearchInput.value.trim() !== "") resetGlobalSearch();
      activateTab(btn.dataset.tab);
    });
  });

  function resetGlobalSearch() {
    globalSearchInput.value = "";
    clearGlobalSearchBtn.classList.remove("visible");
    searchBanner.classList.remove("visible");
    document.querySelectorAll(".searchable-block").forEach((block) => {
      block.style.display = "";
    });
    renderSpells();
    activateTab(currentTab);
  }

  globalSearchInput.addEventListener("input", () => {
    const term = globalSearchInput.value.trim().toLowerCase();
    if (!term) {
      resetGlobalSearch();
      return;
    }
    clearGlobalSearchBtn.classList.add("visible");
    searchBanner.classList.add("visible");
    searchTermLabel.textContent = `"${globalSearchInput.value.trim()}"`;

    tabPanels.forEach((p) => {
      if (p.id !== "panel-ficha") p.classList.add("active");
      else p.classList.remove("active");
    });
    document.querySelectorAll(".searchable-block").forEach((block) => {
      block.style.display = block.innerText.toLowerCase().includes(term)
        ? ""
        : "none";
    });
    renderSpells();
  });

  clearGlobalSearchBtn.addEventListener("click", resetGlobalSearch);
  document
    .getElementById("bannerClearSearchBtn")
    .addEventListener("click", resetGlobalSearch);

  document
    .getElementById("spellTraditionFilter")
    .addEventListener("change", renderSpells);
  document
    .getElementById("spellCircleFilter")
    .addEventListener("change", renderSpells);
  document
    .getElementById("spellTextFilter")
    .addEventListener("input", renderSpells);

  // ======================================================================
  // 6. MINHA FICHA OFICIAL OD2 (MODIFICADORES, CA, LOCALSTORAGE & JSON)
  // ======================================================================
  const STORAGE_KEY = "od2_player_official_sheet_v2";

  const attrIds = ["For", "Des", "Con", "Int", "Sab", "Car"];

  const fieldIds = [
    "charName",
    "charPlayer",
    "charAlignment",
    "charRace",
    "charClass",
    "charSpec",
    "charLevel",
    "charXpCurr",
    "charXpNext",
    "attrForScore",
    "attrDesScore",
    "attrConScore",
    "attrIntScore",
    "attrSabScore",
    "attrCarScore",
    "charDv",
    "charHpCurr",
    "charHpMax",
    "caBase",
    "caArmor",
    "caShield",
    "caOther",
    "jpJpd",
    "jpJpc",
    "jpJps",
    "statBa",
    "statBac",
    "statBad",
    "statMv",
    "charAbilities",
    "charLanguagesBio",
    "thiefLock",
    "thiefTraps",
    "thiefStealth",
    "thiefPickpocket",
    "thiefClimb",
    "thiefHear",
    "coinPo",
    "coinPe",
    "coinPl",
    "coinPc",
    "loadCurrent",
    "charGearNotes",
  ];

  let preparedSpells = [];

  /**
   * Calcula o modificador de atributo segundo a tabela do Old Dragon 2:
   * 2-3: -3 | 4-5: -2 | 6-8: -1 | 9-12: 0 | 13-15: +1 | 16-17: +2 | 18: +3 | 19-20: +4
   */
  function getOd2Modifier(score) {
    const n = parseInt(score, 10);
    if (Number.isNaN(n)) return 0;
    if (n <= 1) return -4;
    if (n <= 3) return -3;
    if (n <= 5) return -2;
    if (n <= 8) return -1;
    if (n <= 12) return 0;
    if (n <= 15) return 1;
    if (n <= 17) return 2;
    if (n === 18) return 3;
    if (n <= 20) return 4;
    return Math.floor((n - 10) / 2);
  }

  function formatMod(mod) {
    return mod > 0 ? `+${mod}` : `${mod}`;
  }

  function getLoadLimits(forScore) {
    const n = parseInt(forScore, 10) || 10;
    if (n <= 3) return { light: 3, heavy: 6, max: 10 };
    if (n <= 5) return { light: 5, heavy: 10, max: 15 };
    if (n <= 8) return { light: 8, heavy: 15, max: 25 };
    if (n <= 12) return { light: 15, heavy: 30, max: 45 };
    if (n <= 15) return { light: 20, heavy: 40, max: 60 };
    if (n <= 17) return { light: 25, heavy: 50, max: 75 };
    if (n === 18) return { light: 30, heavy: 60, max: 90 };
    return { light: 40, heavy: 80, max: 120 };
  }

  function updateAttributesAndCa() {
    let desMod = 0;

    attrIds.forEach((attr) => {
      const inputEl = document.getElementById(`attr${attr}Score`);
      const pillEl = document.getElementById(`attr${attr}Mod`);
      if (!inputEl || !pillEl) return;

      const mod = getOd2Modifier(inputEl.value);
      if (attr === "Des") desMod = mod;

      pillEl.textContent = formatMod(mod);
      pillEl.classList.remove("attr-mod-pos", "attr-mod-neg");
      if (mod > 0) pillEl.classList.add("attr-mod-pos");
      else if (mod < 0) pillEl.classList.add("attr-mod-neg");
    });

    const caDesInput = document.getElementById("caDesMod");
    if (caDesInput) caDesInput.value = desMod;

    const base = parseInt(document.getElementById("caBase").value, 10) || 10;
    const armor = parseInt(document.getElementById("caArmor").value, 10) || 0;
    const shield = parseInt(document.getElementById("caShield").value, 10) || 0;
    const other = parseInt(document.getElementById("caOther").value, 10) || 0;

    document.getElementById("caTotal").value =
      base + armor + shield + desMod + other;

    // Atualiza limites de carga pela FOR e status de sobrecarga
    const forVal = document.getElementById("attrForScore").value;
    const limits = getLoadLimits(forVal);
    document.getElementById("loadLightMax").value = limits.light;
    document.getElementById("loadHeavyMax").value = limits.heavy;
    document.getElementById("loadMaxLimit").value = limits.max;

    const currLoad =
      parseFloat(document.getElementById("loadCurrent").value) || 0;
    const statusEl = document.getElementById("loadStatusBanner");
    if (statusEl) {
      statusEl.classList.remove("text-emerald", "text-amber", "text-red");
      if (currLoad <= limits.light) {
        statusEl.classList.add("text-emerald");
        statusEl.textContent =
          "✅ Carga Leve: Movimento normal sem penalidade.";
      } else if (currLoad <= limits.heavy) {
        statusEl.classList.add("text-amber");
        statusEl.textContent =
          "⚠️ Carga Pesada: Seu Movimento (MV) é reduzido em -3m.";
      } else if (currLoad <= limits.max) {
        statusEl.classList.add("text-red");
        statusEl.textContent =
          "🛑 Carga Máxima: Seu Movimento (MV) é reduzido em -6m.";
      } else {
        statusEl.classList.add("text-red");
        statusEl.textContent =
          "❌ Sobrecarga Extrema: Você não consegue se mover!";
      }
    }
  }

  function loadSheet() {
    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        raw = localStorage.getItem("od2_player_quick_sheet_v1");
      }
      if (!raw) {
        updateAttributesAndCa();
        return;
      }
      applySheetData(JSON.parse(raw));
    } catch (err) {
      updateAttributesAndCa();
    }
  }

  function collectSheetData() {
    const data = { preparedSpells };
    fieldIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) data[id] = el.value;
    });
    return data;
  }

  function applySheetData(data) {
    if (!data || typeof data !== "object") return;
    fieldIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el && data[id] !== undefined) {
        el.value = data[id];
      }
    });
    preparedSpells = Array.isArray(data.preparedSpells)
      ? data.preparedSpells
      : [];
    updateAttributesAndCa();
    renderPreparedSpells();
  }

  function saveSheet() {
    updateAttributesAndCa();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(collectSheetData()));
    } catch (err) {
      // Ignora erro caso armazenamento esteja bloqueado
    }
  }

  function renderPreparedSpells() {
    const listEl = document.getElementById("preparedSpellsList");
    if (preparedSpells.length === 0) {
      listEl.innerHTML =
        '<div class="text-muted" style="font-size:0.8rem; padding:8px 2px;">Nenhuma magia memorizada anotada hoje.</div>';
      return;
    }
    listEl.innerHTML = preparedSpells
      .map(
        (sp, index) => `
          <div class="prepared-spell-item ${sp.used ? "casted" : ""}" data-idx="${index}">
            <label style="display:flex; align-items:center; gap:8px; cursor:pointer; flex:1; min-width:0;">
              <input type="checkbox" data-action="toggle" ${sp.used ? "checked" : ""} />
              <span class="circle-tag">${sp.circle || "1º"}</span>
              <span style="overflow:hidden; text-overflow:ellipsis;">${sp.name}</span>
            </label>
            <button type="button" class="btn btn-sm" data-action="delete" title="Remover magia">✕</button>
          </div>
        `,
      )
      .join("");
  }

  fieldIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", saveSheet);
  });

  document.getElementById("hpMinusBtn").addEventListener("click", () => {
    const curr = document.getElementById("charHpCurr");
    curr.value = Math.max(0, (parseInt(curr.value, 10) || 0) - 1);
    saveSheet();
    if (parseInt(curr.value, 10) === 0) {
      showToast(
        "⚠️ Você chegou a 0 PV! Role 1d20 ≤ JPC no seu próximo turno para estabilizar!",
      );
    }
  });

  document.getElementById("hpPlusBtn").addEventListener("click", () => {
    const curr = document.getElementById("charHpCurr");
    const max = parseInt(document.getElementById("charHpMax").value, 10) || 999;
    curr.value = Math.min(max, (parseInt(curr.value, 10) || 0) + 1);
    saveSheet();
  });

  document
    .getElementById("addPreparedSpellForm")
    .addEventListener("submit", (e) => {
      e.preventDefault();
      const circleSelect = document.getElementById("preparedSpellCircleSelect");
      const input = document.getElementById("preparedSpellInput");
      const val = input.value.trim();
      if (!val) return;
      preparedSpells.push({
        circle: circleSelect.value,
        name: val,
        used: false,
      });
      input.value = "";
      renderPreparedSpells();
      saveSheet();
    });

  document
    .getElementById("preparedSpellsList")
    .addEventListener("click", (e) => {
      const item = e.target.closest(".prepared-spell-item");
      if (!item) return;
      const idx = Number(item.dataset.idx);
      const actionEl = e.target.closest("[data-action]");
      if (!actionEl) return;

      if (actionEl.dataset.action === "toggle") {
        preparedSpells[idx].used = !preparedSpells[idx].used;
      } else if (actionEl.dataset.action === "delete") {
        preparedSpells.splice(idx, 1);
      }
      renderPreparedSpells();
      saveSheet();
    });

  document
    .getElementById("exportSheetJsonBtn")
    .addEventListener("click", () => {
      try {
        const payload = JSON.stringify(collectSheetData(), null, 2);
        const blob = new Blob([payload], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const safeName = (
          document.getElementById("charName").value.trim() || "personagem_od2"
        )
          .toLowerCase()
          .replace(/[^a-z0-9_-]+/g, "_");
        const a = document.createElement("a");
        a.href = url;
        a.download = `${safeName}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("⬇️ Ficha exportada em JSON com sucesso!");
      } catch (err) {
        showToast("❌ Não foi possível exportar o arquivo JSON.");
      }
    });

  const importFileInput = document.getElementById("importSheetFileInput");
  document
    .getElementById("importSheetJsonBtn")
    .addEventListener("click", () => {
      importFileInput.click();
    });

  importFileInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        applySheetData(parsed);
        saveSheet();
        showToast("⬆️ Ficha importada do JSON com sucesso!");
      } catch (err) {
        showToast("❌ Arquivo JSON inválido.");
      }
      importFileInput.value = "";
    };
    reader.readAsText(file);
  });

  document.getElementById("copySheetBtn").addEventListener("click", () => {
    const attrsSummary = attrIds
      .map(
        (a) =>
          `${a.toUpperCase()} ${document.getElementById(`attr${a}Score`).value} (${document.getElementById(`attr${a}Mod`).textContent})`,
      )
      .join(" | ");

    const summary = [
      `=== FICHA OLD DRAGON 2 ===`,
      `Personagem: ${document.getElementById("charName").value || "Sem nome"} | Jogador: ${document.getElementById("charPlayer").value || "—"}`,
      `Raça/Classe/Esp.: ${document.getElementById("charRace").value || "—"} / ${document.getElementById("charClass").value || "—"} (${document.getElementById("charSpec").value || "Base"}) | Nível ${document.getElementById("charLevel").value} | Alinhamento: ${document.getElementById("charAlignment").value}`,
      `XP: ${document.getElementById("charXpCurr").value}/${document.getElementById("charXpNext").value} | PV: ${document.getElementById("charHpCurr").value}/${document.getElementById("charHpMax").value} (DV ${document.getElementById("charDv").value}) | CA: ${document.getElementById("caTotal").value}`,
      `Atributos: ${attrsSummary}`,
      `JP: JPD ${document.getElementById("jpJpd").value} | JPC ${document.getElementById("jpJpc").value} | JPS ${document.getElementById("jpJps").value}`,
      `Ataque & Mov.: BA ${document.getElementById("statBa").value} | BAC ${document.getElementById("statBac").value} | BAD ${document.getElementById("statBad").value} | MV/Carga: ${document.getElementById("statMv").value}`,
      `Moedas: ${document.getElementById("coinPo").value} PO, ${document.getElementById("coinPe").value} PE, ${document.getElementById("coinPl").value} PL, ${document.getElementById("coinPc").value} PC`,
      `Habilidades: ${document.getElementById("charAbilities").value || "—"}`,
      `Equipamentos/Notas: ${document.getElementById("charGearNotes").value || "—"}`,
    ].join("\n");

    const tempArea = document.createElement("textarea");
    tempArea.value = summary;
    document.body.appendChild(tempArea);
    tempArea.select();
    document.execCommand("copy");
    document.body.removeChild(tempArea);
    showToast("📋 Resumo da ficha copiado para a área de transferência!");
  });

  document.getElementById("resetSheetBtn").addEventListener("click", () => {
    applySheetData({
      charName: "",
      charPlayer: "",
      charAlignment: "Ordem",
      charRace: "",
      charClass: "",
      charSpec: "",
      charLevel: 1,
      charXpCurr: 0,
      charXpNext: 2000,
      attrForScore: 10,
      attrDesScore: 10,
      attrConScore: 10,
      attrIntScore: 10,
      attrSabScore: 10,
      attrCarScore: 10,
      charDv: "1d8",
      charHpCurr: 8,
      charHpMax: 8,
      caBase: 10,
      caArmor: 0,
      caShield: 0,
      caOther: 0,
      jpJpd: 5,
      jpJpc: 5,
      jpJps: 5,
      statBa: "+0",
      statBac: "+0",
      statBad: "+0",
      statMv: "9m • Leve",
      charAbilities: "",
      charLanguagesBio: "",
      thiefLock: "1-2",
      thiefTraps: "1-2",
      thiefStealth: "1-2",
      thiefPickpocket: "1-2",
      thiefClimb: "1-3",
      thiefHear: "1-2",
      coinPo: 0,
      coinPe: 0,
      coinPl: 0,
      coinPc: 0,
      loadCurrent: 0,
      charGearNotes: "",
      preparedSpells: [],
    });
    saveSheet();
    showToast("🗑️ Ficha limpa e salva.");
  });

  // Inicialização
  renderTables();
  renderAcronymModal();
  renderSpells();
  loadSheet();
  renderPreparedSpells();
});
