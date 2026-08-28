export const filmes = [
  {
    id: 1,
    titulo: "A Última Frequência",
    ano: 2024,
    genero: "Ficção científica",
    nota: 8.7,
    duracao: "2h 08min",
    cor: "#c85d4b",
    simbolo: "◉",
    destaque: true,
    descricao:
      "Numa cidade onde todas as memórias são transmitidas por rádio, uma engenheira descobre uma frequência que não deveria existir.",
  },
  {
    id: 2,
    titulo: "Cidade de Vidro",
    ano: 2023,
    genero: "Suspense",
    nota: 8.2,
    duracao: "1h 54min",
    cor: "#2f5b72",
    simbolo: "◇",
    descricao:
      "Uma arquiteta regressa à cidade natal e encontra pistas de um desaparecimento escondidas nos seus próprios projetos.",
  },
  {
    id: 3,
    titulo: "Maré Alta",
    ano: 2022,
    genero: "Drama",
    nota: 7.9,
    duracao: "2h 16min",
    cor: "#277a80",
    simbolo: "≈",
    descricao:
      "Depois de anos afastada, uma fotógrafa volta à ilha onde cresceu para cuidar do pai e revisitar antigas feridas.",
  },
  {
    id: 4,
    titulo: "Entre Estrelas",
    ano: 2024,
    genero: "Aventura",
    nota: 8.5,
    duracao: "2h 21min",
    cor: "#624a88",
    simbolo: "✦",
    descricao:
      "Dois irmãos atravessam o deserto em busca de um observatório abandonado que pode mudar a história da sua família.",
  },
  {
    id: 5,
    titulo: "O Som do Silêncio",
    ano: 2021,
    genero: "Drama",
    nota: 8.9,
    duracao: "1h 48min",
    cor: "#806649",
    simbolo: "◌",
    descricao:
      "Um maestro perde a audição na noite de estreia e precisa descobrir uma nova forma de continuar a ouvir o mundo.",
  },
  {
    id: 6,
    titulo: "Depois da Chuva",
    ano: 2023,
    genero: "Romance",
    nota: 7.6,
    duracao: "1h 42min",
    cor: "#53748a",
    simbolo: "☂",
    descricao:
      "Um encontro casual numa estação transforma um dia cinzento numa história sobre recomeços.",
  },
  {
    id: 7,
    titulo: "Linha de Fuga",
    ano: 2020,
    genero: "Ação",
    nota: 8.1,
    duracao: "2h 02min",
    cor: "#9b4b3c",
    simbolo: "↗",
    descricao:
      "Uma piloto de ralis aceita uma última missão e descobre que está a ser perseguida pela própria equipa.",
  },
  {
    id: 8,
    titulo: "O Jardim Secreto",
    ano: 2022,
    genero: "Fantasia",
    nota: 8.4,
    duracao: "1h 57min",
    cor: "#426e55",
    simbolo: "✿",
    descricao:
      "Num bairro esquecido, uma criança encontra um jardim que floresce apenas quando alguém conta a verdade.",
  },
];

export const generos = ["Todos", ...new Set(filmes.map((filme) => filme.genero))];
