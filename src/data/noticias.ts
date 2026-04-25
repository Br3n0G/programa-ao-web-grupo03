import type { Noticia } from "../types";

export const noticias: Noticia[] = [
  {
    id: 1,
    titulo: "Sinais de afinamento da Membrana são registrados no interior de SP",
    subtitulo: "Agentes da Ordo Realitas foram despachados após relatos de Lodo Preto.",
    conteudo: "Moradores de uma pequena cidade relataram um frio atípico e a presença de uma substância viscosa escura perto do antigo sanatório. O Esoterrorismo parece estar ganhando força na região.\n\nEspecialistas em Ocultismo apontam que o Medo está se manifestando fisicamente. 'A realidade está sangrando', afirmou um agente de campo que preferiu não se identificar.\n\nA recomendação oficial é evitar locais abandonados à noite e relatar qualquer ruído de 'correntes' imediatamente às autoridades locais.",
    imagemCapa: "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=800&q=80",
    autorId: 6,
    cidadeId: 1,
    uf: "SP", // Adicionado para o filtro funcionar
    tags: [
      { id: 1, nome: "Paranormal", slug: "paranormal", cor: "#b32424" }
    ],
    publicada: true,
    visualizacoes: 4020,
    criadoEm: "2024-03-10",
    atualizadoEm: "2024-03-10"
  },
  {
    id: 2,
    titulo: "Hollow Knight: Silksong ganha data de lançamento (Apenas nos nossos sonhos)",
    subtitulo: "Comunidade indie entra em desespero coletivo após mais um evento sem anúncios.",
    conteudo: "A esperança é a última que morre, mas para os fãs da Team Cherry, ela já está precisando de um ritual de ressurreição. Mais um grande evento de jogos passou sem nenhuma menção à continuação de Hollow Knight.\n\nFóruns na internet já estão criando teorias da conspiração de que o jogo foi um delírio coletivo. Enquanto isso, jogadores de Celeste e Hades tentam consolar os fãs com speedruns.\n\nEspecialistas afirmam que o jogo sairá 'quando estiver pronto', uma frase que agora causa calafrios em qualquer fã de jogos independentes.",
    imagemCapa: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80",
    autorId: 10,
    cidadeId: 2,
    uf: "SC",
    tags: [
      { id: 2, nome: "Indie Games", slug: "indie-games", cor: "#4a90e2" }
    ],
    publicada: true,
    visualizacoes: 8400,
    criadoEm: "2024-03-15",
    atualizadoEm: "2024-03-15"
  },
  {
    id: 3,
    titulo: "Madeireiros fogem após encontrar ser com 'pés virados' na floresta (RASCUNHO)",
    subtitulo: "A lenda do Curupira ganha força em nova reserva ambiental.",
    conteudo: "Um grupo de extração ilegal de madeira abandonou seus equipamentos às pressas nesta madrugada. Em depoimento confuso, afirmaram ser perseguidos por um menino de cabelos de fogo e pés invertidos.\n\nHistoriadores e defensores da cultura nacional celebraram o ocorrido como uma vitória da natureza. 'O folclore não é apenas história para criança, é a defesa da nossa terra', comentou Iara, pesquisadora local.\n\nAs autoridades estão investigando a extração ilegal, mas os moradores locais já deixaram oferendas de fumo na borda da mata em agradecimento.",
    imagemCapa: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80",
    autorId: 4,
    cidadeId: 3,
    uf: "AM",
    tags: [
      { id: 3, nome: "Folclore", slug: "folclore", cor: "#4caf50" }
    ],
    publicada: false, 
    visualizacoes: 0,
    criadoEm: "2024-03-20",
    atualizadoEm: "2024-03-20"
  },
  {
    id: 4,
    titulo: "Raios fora de época em tempestade chamam atenção de meteorologistas",
    subtitulo: "E de adoradores de Thor, que afirmam ter visto um martelo rasgando os céus.",
    conteudo: "Uma tempestade elétrica sem precedentes atingiu o hemisfério norte. O que era para ser um fenômeno natural virou pauta de debates quando fotos mostrando um brilho metálico na forma de um martelo viralizaram.\n\nCéticos apontam para edição de imagem, mas especialistas em mitologia nórdica estão em êxtase. Paralelamente, no Olimpo grego, há relatos de que Zeus estaria processando Thor por plágio de efeitos climáticos.\n\nA defesa de Asgard não comentou o caso, e Loki é considerado o principal suspeito de ter vazado as fotos na internet.",
    imagemCapa: "/raios-imagem.jpg",
    autorId: 9,
    cidadeId: 4,
    uf: "INT", // Internacional
    tags: [
      { id: 4, nome: "Mitologia", slug: "mitologia", cor: "#d4af37" }
    ],
    publicada: true,
    visualizacoes: 3200,
    criadoEm: "2024-03-22",
    atualizadoEm: "2024-03-22"
  },
  {
    id: 5,
    titulo: "Expedição arqueológica descobre passagem secreta no Duat",
    subtitulo: "Manuscritos sugerem que Osíris está reformando o submundo egípcio.",
    conteudo: "Novas escavações próximas ao Vale dos Reis revelaram papiros inéditos. Os textos indicam uma grande obra de infraestrutura no Duat, o reino dos mortos egípcio, visando melhorar o trânsito das almas.\n\nO papiro cita a criação de uma 'via expressa' para escapar de Ammit, a devoradora. Arqueólogos estão impressionados com a burocracia divina descrita nos textos antigos.\n\nCuriosamente, estúdios de jogos indies já estão usando a descoberta como base para um novo rogue-like de ação e mitologia.",
    imagemCapa: "duat.webp",
    autorId: 9,
    cidadeId: 5,
    uf: "INT",
    tags: [
      { id: 4, nome: "Mitologia", slug: "mitologia", cor: "#d4af37" },
      { id: 2, nome: "Indie Games", slug: "indie-games", cor: "#4a90e2" }
    ],
    publicada: true,
    visualizacoes: 5120,
    criadoEm: "2024-03-25",
    atualizadoEm: "2024-03-25"
  },
  {
    id: 6,
    titulo: "Ruídos estranhos no subsolo de Curitiba mobilizam vigilantes",
    subtitulo: "A Ordem investiga se há conexão com antigos túneis da era colonial.",
    conteudo: "Vigilantes noturnos do centro histórico relataram sons de arranhões vindos de bueiros. A análise preliminar não indica problemas estruturais, mas o nível de Entropia na região subiu consideravelmente.",
    imagemCapa: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=800",
    autorId: 6, // Aparece no perfil do Joui
    cidadeId: 6,
    uf: "PR",
    tags: [{ id: 1, nome: "Paranormal", slug: "paranormal", cor: "#b32424" }],
    publicada: true,
    visualizacoes: 1120,
    criadoEm: "2024-04-01",
    atualizadoEm: "2024-04-01"
  },
  {
    id: 7,
    titulo: "Desaparecimento em Arraial do Cabo intriga autoridades",
    subtitulo: "Turistas afirmam ter visto luzes sob a água antes do incidente.",
    conteudo: "Três mergulhadores experientes desapareceram durante um mergulho noturno. Equipamentos foram encontrados intactos na areia, mas sem sinais de luta ou afogamento.",
    imagemCapa: "https://images.unsplash.com/photo-1551244072-5d12893278ab?w=800",
    autorId: 2,
    cidadeId: 7,
    uf: "RJ",
    tags: [{ id: 1, nome: "Paranormal", slug: "paranormal", cor: "#b32424" }],
    publicada: true,
    visualizacoes: 2500,
    criadoEm: "2024-04-02",
    atualizadoEm: "2024-04-02"
  },
  {
    id: 8,
    titulo: "Relatório de Incidente #88 - Ouro Preto (RASCUNHO)",
    subtitulo: "Possível manifestação de Conhecimento em biblioteca centenária.",
    conteudo: "Livros começaram a flutuar e as páginas se rearranjavam sozinhas para formar símbolos de um idioma desconhecido. Investigação em andamento.",
    imagemCapa: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800",
    autorId: 6, // Rascunho para o perfil do Joui
    cidadeId: 8,
    uf: "MG",
    tags: [{ id: 3, nome: "Folclore", slug: "folclore", cor: "#4caf50" }],
    publicada: false,
    visualizacoes: 0,
    criadoEm: "2024-04-05",
    atualizadoEm: "2024-04-05"
  },
  {
    id: 9,
    titulo: "Fenômenos magnéticos em Porto Alegre desorientam aves",
    subtitulo: "Pássaros estão colidindo contra prédios sem explicação biológica.",
    conteudo: "Meteorologistas e biólogos estão perplexos. Agentes da Ordem suspeitam de um artefato de Energia escondido no topo de um dos edifícios comerciais do centro.",
    imagemCapa: "https://images.unsplash.com/photo-1470116945706-e6bf5d5a53ca?w=800",
    autorId: 10,
    cidadeId: 9,
    uf: "RS",
    tags: [{ id: 2, nome: "Indie Games", slug: "indie-games", cor: "#4a90e2" }],
    publicada: true,
    visualizacoes: 1890,
    criadoEm: "2024-04-07",
    atualizadoEm: "2024-04-07"
  },
  {
    id: 10,
    titulo: "A lenda do casarão mal-assombrado de Salvador (RASCUNHO)",
    subtitulo: "Gritos de auxílio são ouvidos mesmo com o prédio vazio há 50 anos.",
    conteudo: "Vizinhos relatam que as luzes se acendem sozinhas e sombras dançam nas janelas durante a madrugada. Possível caso de assombração de Sangue.",
    imagemCapa: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800",
    autorId: 6, // Mais um rascunho do Joui
    cidadeId: 10,
    uf: "BA",
    tags: [{ id: 1, nome: "Paranormal", slug: "paranormal", cor: "#b32424" }],
    publicada: false,
    visualizacoes: 0,
    criadoEm: "2024-04-10",
    atualizadoEm: "2024-04-10"
  },
  {
    id: 11,
    titulo: "Passagem secreta descoberta em teatro de Manaus",
    subtitulo: "Operários encontraram sala escondida com símbolos da Ordem.",
    conteudo: "Durante uma reforma no palco principal, uma alavanca revelou um compartimento secreto contendo uniformes e medalhões datados da década de 70.",
    imagemCapa: "https://xforgeassets001.xboxlive.com/pf-title-b63a0803d3653643-ee7b/a56a0507-2640-49ef-b51c-bb2e3d6c4106/TheaterRoleplay_screenshot_2.jpg",
    autorId: 4,
    cidadeId: 11,
    uf: "PA",
    tags: [{ id: 3, nome: "Folclore", slug: "folclore", cor: "#4caf50" }],
    publicada: true,
    visualizacoes: 3100,
    criadoEm: "2024-04-12",
    atualizadoEm: "2024-04-12"
  },
  {
    id: 12,
    titulo: "Sinais de rádio pirata em Fortaleza transmitem o Medo",
    subtitulo: "Frequência desconhecida causa pesadelos em quem a sintoniza.",
    conteudo: "O sinal sobrepõe as rádios locais por apenas 5 minutos. Quem ouve relata sentir uma presença no quarto horas depois.",
    imagemCapa:     "https:/www.haystack.mit.edu/wp-content/uploads/2025/10/Daytime_antenna-scaled.jpg",
    autorId: 6, // Joui investigando
    cidadeId: 12,
    uf: "CE",
    tags: [{ id: 1, nome: "Paranormal", slug: "paranormal", cor: "#b32424" }],
    publicada: true,
    visualizacoes: 950,
    criadoEm: "2024-04-15",
    atualizadoEm: "2024-04-15"
  },
  {
    id: 13,
    titulo: "Estátua de praça em Brasília muda de posição durante a noite",
    subtitulo: "Câmeras de segurança registraram movimento sutil do monumento.",
    conteudo: "A estátua de bronze parece estar 'olhando' para o Congresso. Especialistas da Ordem temem que seja uma criatura de Conhecimento petrificada.",
    imagemCapa: "https://s2-g1.glbimg.com/P3ApSacMyCGpqz1r_cvdc5zkIic=/0x0:1080x1080/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2021/r/I/koGkfwRpCLjwui8PNjBA/02-manutencao-finalizada.png",
    autorId: 9,
    cidadeId: 13,
    uf: "DF",
    tags: [{ id: 4, nome: "Mitologia", slug: "mitologia", cor: "#d4af37" }],
    publicada: true,
    visualizacoes: 6700,
    criadoEm: "2024-04-16",
    atualizadoEm: "2024-04-16"
  },
  {
    id: 14,
    titulo: "Tempestade de areia vermelha em Recife",
    subtitulo: "O fenômeno cobriu a cidade e causou náuseas na população.",
    conteudo: "Análises de laboratório mostram que a areia contém traços de DNA humano não identificado. A cidade está sob alerta de quarentena paranormal.",
    imagemCapa: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800",
    autorId: 6, // Notícia publicada do Joui
    cidadeId: 14,
    uf: "PE",
    tags: [{ id: 1, nome: "Paranormal", slug: "paranormal", cor: "#b32424" }],
    publicada: true,
    visualizacoes: 4200,
    criadoEm: "2024-04-18",
    atualizadoEm: "2024-04-18"
  },
  {
    id: 15,
    titulo: "Vultos nas montanhas do Espírito Santo (RASCUNHO)",
    subtitulo: "Relatos de caminhoneiros sugerem criaturas de 3 metros de altura.",
    conteudo: "O rastro deixado na mata indica que algo muito pesado e quente passou por ali, derretendo a vegetação rasteira.",
    imagemCapa: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    autorId: 2,
    cidadeId: 15,
    uf: "ES",
    tags: [{ id: 3, nome: "Folclore", slug: "folclore", cor: "#4caf50" }],
    publicada: false,
    visualizacoes: 0,
    criadoEm: "2024-04-20",
    atualizadoEm: "2024-04-20"
  }
];