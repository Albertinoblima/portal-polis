export interface CrosswordEntry {
  number: number;
  direction: "across" | "down";
  row: number;
  col: number;
  answer: string;
  clue: string;
}

export interface CrosswordPuzzle {
  slug: string;
  /** Data de publicação (YYYY-MM-DD) — a edição do dia é sempre a mais recente já publicada. */
  date: string;
  theme: string;
  entries: CrosswordEntry[];
}

/**
 * Uma edição por dia, como no jornal impresso: para publicar a próxima,
 * basta acrescentar um novo objeto a este array com a data de amanhã — a
 * página de Palavras Cruzadas sempre exibe a edição mais recente já publicada.
 */
export const CROSSWORDS: CrosswordPuzzle[] = [
  {
    slug: "politicas-publicas",
    date: "2026-07-16",
    theme: "Políticas Públicas",
    entries: [
      {
        number: 1,
        direction: "down",
        row: 0,
        col: 0,
        answer: "IMPOSTO",
        clue: "Tributo cobrado pelo Estado sobre renda, consumo ou patrimônio.",
      },
      {
        number: 2,
        direction: "down",
        row: 0,
        col: 2,
        answer: "EDUCACAO",
        clue: "Direito social garantido pela Constituição, da creche à universidade.",
      },
      {
        number: 3,
        direction: "down",
        row: 0,
        col: 8,
        answer: "DEMOCRACIA",
        clue: "Regime em que o poder emana do povo, exercido direta ou indiretamente.",
      },
      {
        number: 4,
        direction: "down",
        row: 1,
        col: 6,
        answer: "SANEAMENTO",
        clue: "Política de água tratada e coleta de esgoto, essencial à saúde pública.",
      },
      {
        number: 5,
        direction: "across",
        row: 3,
        col: 0,
        answer: "ORCAMENTO",
        clue: "Peça que prevê receitas e despesas do governo para o ano.",
      },
      {
        number: 6,
        direction: "down",
        row: 3,
        col: 4,
        answer: "MUNICIPIO",
        clue: "Menor ente federativo, governado por um prefeito.",
      },
      {
        number: 7,
        direction: "across",
        row: 4,
        col: 0,
        answer: "SUA",
        clue: 'Pronome possessivo: "É ___ opinião que importa."',
      },
    ],
  },
  {
    slug: "pernambuco",
    date: "2026-07-24",
    theme: "Pernambuco",
    entries: [
      {
        number: 1,
        direction: "down",
        row: 0,
        col: 7,
        answer: "CARUARU",
        clue: "Cidade do Agreste famosa pela festa de São João e pelo Alto do Moura.",
      },
      {
        number: 2,
        direction: "down",
        row: 1,
        col: 0,
        answer: "CAPIBARIBE",
        clue: "Rio que corta a cidade do Recife, cenário do Carnaval sobre as águas.",
      },
      {
        number: 3,
        direction: "down",
        row: 1,
        col: 1,
        answer: "FREVO",
        clue: "Ritmo acelerado ao som de metais, dançado com passos rápidos e sombrinha no Carnaval do Recife.",
      },
      {
        number: 4,
        direction: "down",
        row: 1,
        col: 3,
        answer: "JANGADA",
        clue: "Embarcação tradicional de pescadores do litoral nordestino, feita de troncos amarrados.",
      },
      {
        number: 5,
        direction: "across",
        row: 3,
        col: 0,
        answer: "PERNAMBUCO",
        clue: "Estado nordestino cuja capital é o Recife.",
      },
      {
        number: 6,
        direction: "down",
        row: 3,
        col: 5,
        answer: "MARACATU",
        clue: "Manifestação afro-brasileira com cortejo de realeza, ao som de alfaias, típica de Pernambuco.",
      },
      {
        number: 7,
        direction: "down",
        row: 3,
        col: 9,
        answer: "OLINDA",
        clue: "Cidade histórica vizinha do Recife, Patrimônio Mundial da Unesco, famosa pelos bonecos gigantes de Carnaval.",
      },
    ],
  },
  {
    slug: "cidades-de-pernambuco",
    date: "2026-07-26",
    theme: "Cidades de Pernambuco",
    entries: [
      {
        number: 1,
        direction: "down",
        row: 2,
        col: 0,
        answer: "IGARASSU",
        clue: "Cidade da Grande Recife considerada uma das mais antigas do Brasil, com o primeiro convento franciscano do país.",
      },
      {
        number: 2,
        direction: "down",
        row: 2,
        col: 1,
        answer: "PAULISTA",
        clue: "Cidade da Região Metropolitana do Recife, com longas praias urbanas como Janga e Maria Farinha.",
      },
      {
        number: 3,
        direction: "down",
        row: 2,
        col: 2,
        answer: "TRIUNFO",
        clue: "Cidade do Sertão, no Vale do Pajeú, uma das mais altas de Pernambuco e conhecida pelo clima frio.",
      },
      {
        number: 4,
        direction: "across",
        row: 3,
        col: 0,
        answer: "GARANHUNS",
        clue: 'Cidade do Agreste apelidada de "Suíça Pernambucana", sede do tradicional Festival de Inverno.',
      },
      {
        number: 5,
        direction: "down",
        row: 3,
        col: 3,
        answer: "ARCOVERDE",
        clue: "Cidade do Sertão, historicamente um dos principais entroncamentos rodoferroviários de Pernambuco.",
      },
      {
        number: 6,
        direction: "down",
        row: 3,
        col: 7,
        answer: "NORDESTE",
        clue: "Região do Brasil onde fica Pernambuco, ao lado de estados como Bahia e Ceará.",
      },
      {
        number: 7,
        direction: "down",
        row: 3,
        col: 8,
        answer: "SALGUEIRO",
        clue: 'Cidade do Sertão pernambucano, polo comercial conhecido como a "Capital do Sertão".',
      },
    ],
  },
  {
    slug: "democracia-e-soberania",
    date: "2026-07-27",
    theme: "Democracia e Soberania",
    entries: [
      {
        number: 1,
        direction: "down",
        row: 0,
        col: 6,
        answer: "SOBERANIA",
        clue: "Poder supremo de uma nação para decidir seus próprios rumos, sem interferência de outros países.",
      },
      {
        number: 2,
        direction: "down",
        row: 3,
        col: 5,
        answer: "TERRITORIO",
        clue: "Extensão de terra sob a jurisdição de um Estado — um dos elementos que sustentam a soberania nacional.",
      },
      {
        number: 3,
        direction: "down",
        row: 4,
        col: 3,
        answer: "GOVERNO",
        clue: "Conjunto de poderes e instituições que administram o Estado e executam suas políticas.",
      },
      {
        number: 4,
        direction: "down",
        row: 4,
        col: 8,
        answer: "CIDADANIA",
        clue: "Conjunto de direitos e deveres que ligam a pessoa ao Estado democrático.",
      },
      {
        number: 5,
        direction: "down",
        row: 4,
        col: 9,
        answer: "NACAO",
        clue: "Comunidade de um povo organizada politicamente sob um Estado soberano.",
      },
      {
        number: 6,
        direction: "across",
        row: 5,
        col: 0,
        answer: "DEMOCRACIA",
        clue: "Regime em que o poder emana do povo, exercido direta ou indiretamente.",
      },
      {
        number: 7,
        direction: "down",
        row: 5,
        col: 1,
        answer: "ESTADO",
        clue: "Ente político dotado de território, povo e governo próprio, reconhecido por outras nações.",
      },
    ],
  },
  {
    slug: "cultura-de-pernambuco",
    date: "2026-07-28",
    theme: "Cultura de Pernambuco",
    entries: [
      {
        number: 1,
        direction: "down",
        row: 1,
        col: 6,
        answer: "VITALINO",
        clue: "Mestre ceramista do Alto do Moura, em Caruaru, famoso pelas esculturas de barro do cotidiano nordestino.",
      },
      {
        number: 2,
        direction: "down",
        row: 2,
        col: 2,
        answer: "FREVO",
        clue: "Dança e ritmo símbolo do Carnaval de Pernambuco, com passos acelerados e o uso da sombrinha.",
      },
      {
        number: 3,
        direction: "across",
        row: 3,
        col: 0,
        answer: "MARACATU",
        clue: "Cortejo afro-brasileiro de realeza negra, ao som das alfaias, um dos maiores símbolos culturais de Pernambuco.",
      },
      {
        number: 3,
        direction: "down",
        row: 3,
        col: 0,
        answer: "MANGUEBEAT",
        clue: "Movimento musical surgido no Recife nos anos 1990, que misturou ritmos regionais a guitarras e rock.",
      },
      {
        number: 4,
        direction: "down",
        row: 3,
        col: 3,
        answer: "ARTESANATO",
        clue: "Produção manual de objetos como cerâmica e renda, tradição forte no Agreste pernambucano.",
      },
      {
        number: 5,
        direction: "down",
        row: 3,
        col: 4,
        answer: "CORDEL",
        clue: "Literatura popular em versos, geralmente ilustrada com xilogravura e vendida em folhetos de capa colorida.",
      },
    ],
  },
  {
    slug: "xadrez-politico",
    date: "2026-08-01",
    theme: "Xadrez Político",
    entries: [
      {
        number: 1,
        direction: "down",
        row: 1,
        col: 1,
        answer: "BASTIDORES",
        clue: "Onde ocorrem as negociações e articulações políticas, longe dos holofotes públicos.",
      },
      {
        number: 2,
        direction: "across",
        row: 3,
        col: 0,
        answer: "ESTRATEGIA",
        clue: "Plano de ação cuidadosamente arquitetado para vencer uma disputa, como num jogo de xadrez.",
      },
      {
        number: 2,
        direction: "down",
        row: 3,
        col: 0,
        answer: "ESQUEMA",
        clue: "Arranjo, muitas vezes velado, para articular apoios ou vantagens políticas.",
      },
      {
        number: 3,
        direction: "down",
        row: 3,
        col: 3,
        answer: "REI",
        clue: "Peça mais importante do tabuleiro de xadrez — na política, a figura central que concentra o poder.",
      },
      {
        number: 4,
        direction: "down",
        row: 3,
        col: 4,
        answer: "ALIANCA",
        clue: "Acordo entre partidos ou lideranças para somar forças em uma disputa eleitoral.",
      },
      {
        number: 5,
        direction: "down",
        row: 3,
        col: 7,
        answer: "GOVERNO",
        clue: "Conjunto de poderes e instituições que administram o Estado e executam suas políticas.",
      },
    ],
  },
  {
    slug: "ariano-suassuna",
    date: "2026-08-04",
    theme: "Ariano Suassuna",
    entries: [
      {
        number: 1,
        direction: "across",
        row: 3,
        col: 0,
        answer: "ARMORIAL",
        clue: "Movimento cultural criado por Ariano Suassuna em 1970, unindo cordel, xilogravura e repente à erudição.",
      },
      {
        number: 1,
        direction: "down",
        row: 3,
        col: 0,
        answer: "ARIANO",
        clue: "Primeiro nome do escritor paraibano criador do Auto da Compadecida, radicado no Recife.",
      },
      {
        number: 2,
        direction: "down",
        row: 3,
        col: 3,
        answer: "OBRA",
        clue: "Conjunto dos trabalhos literários e teatrais deixados por um autor.",
      },
      {
        number: 3,
        direction: "down",
        row: 3,
        col: 4,
        answer: "ROMANCE",
        clue: "Gênero narrativo do livro 'A Pedra do Reino', magnum opus de Suassuna.",
      },
      {
        number: 4,
        direction: "down",
        row: 3,
        col: 6,
        answer: "AUTO",
        clue: "Peça teatral popular de origem medieval — a mais famosa de Suassuna é 'da Compadecida'.",
      },
      {
        number: 5,
        direction: "down",
        row: 3,
        col: 7,
        answer: "LITERATURA",
        clue: "Arte da palavra escrita, que Suassuna enriqueceu ao valorizar a cultura popular nordestina.",
      },
    ],
  },
  {
    slug: "artistas-brasileiros",
    date: "2026-08-11",
    theme: "Artistas Brasileiros",
    entries: [
      {
        number: 1,
        direction: "down",
        row: 0,
        col: 7,
        answer: "GILBERTO",
        clue: "Cantor, compositor e ex-ministro da Cultura, um dos fundadores do movimento Tropicália ao lado de Caetano.",
      },
      {
        number: 2,
        direction: "down",
        row: 3,
        col: 4,
        answer: "ELIS",
        clue: "Cantora de 'Águas de Março' e 'Como Nossos Pais', uma das maiores vozes da história da MPB.",
      },
      {
        number: 3,
        direction: "down",
        row: 4,
        col: 1,
        answer: "VOLPI",
        clue: "Pintor de origem italiana radicado em São Paulo, famoso pelas fachadas e bandeirinhas de festa junina em suas telas.",
      },
      {
        number: 4,
        direction: "down",
        row: 4,
        col: 6,
        answer: "CAETANO",
        clue: "Cantor e compositor baiano, um dos criadores do Tropicalismo ao lado de Gilberto Gil.",
      },
      {
        number: 5,
        direction: "across",
        row: 5,
        col: 0,
        answer: "PORTINARI",
        clue: "Pintor de Brodósqui autor dos painéis 'Guerra e Paz', doados à sede da ONU em Nova York.",
      },
      {
        number: 6,
        direction: "down",
        row: 5,
        col: 3,
        answer: "TARSILA",
        clue: "Pintora modernista, autora de 'Abaporu' e 'Operários' — sobrenome do Amaral.",
      },
    ],
  },
  {
    slug: "corrupcao",
    date: "2026-08-20",
    theme: "Corrupção",
    entries: [
      {
        number: 1,
        direction: "across",
        row: 3,
        col: 0,
        answer: "CORRUPCAO",
        clue: "Uso desonesto do poder público para obter vantagens privadas indevidas.",
      },
      {
        number: 1,
        direction: "down",
        row: 3,
        col: 0,
        answer: "CARTEL",
        clue: "Acordo secreto entre empresas para fraudar licitações e manipular preços.",
      },
      {
        number: 2,
        direction: "down",
        row: 3,
        col: 2,
        answer: "ROUBO",
        clue: "Ato de subtrair bens ou recursos alheios, muitas vezes públicos, sem direito.",
      },
      {
        number: 3,
        direction: "down",
        row: 3,
        col: 5,
        answer: "PROPINA",
        clue: "Quantia paga ilicitamente a um agente público para obter favorecimento.",
      },
      {
        number: 4,
        direction: "down",
        row: 3,
        col: 7,
        answer: "AUDITORIA",
        clue: "Exame minucioso de contas e processos, ferramenta essencial no combate à corrupção.",
      },
      {
        number: 5,
        direction: "down",
        row: 3,
        col: 8,
        answer: "OMISSAO",
        clue: "Falha em agir ou fiscalizar quando deveria, favorecendo a impunidade.",
      },
    ],
  },
  {
    slug: "eleicoes",
    date: "2026-08-27",
    theme: "Eleições",
    entries: [
      {
        number: 1,
        direction: "across",
        row: 3,
        col: 0,
        answer: "ELEICAO",
        clue: "Processo pelo qual o povo escolhe seus representantes pelo voto direto.",
      },
      {
        number: 1,
        direction: "down",
        row: 3,
        col: 0,
        answer: "ELEITOR",
        clue: "Cidadão que possui título e pode votar nas urnas.",
      },
      {
        number: 2,
        direction: "down",
        row: 3,
        col: 2,
        answer: "ELETRONICA",
        clue: "Tipo de urna usada no Brasil desde 1996, que agilizou a apuração dos votos.",
      },
      {
        number: 3,
        direction: "down",
        row: 3,
        col: 4,
        answer: "CANDIDATO",
        clue: "Pessoa que se apresenta para disputar um cargo eletivo.",
      },
      {
        number: 4,
        direction: "down",
        row: 3,
        col: 5,
        answer: "APURACAO",
        clue: "Contagem oficial dos votos após o encerramento da votação.",
      },
      {
        number: 5,
        direction: "down",
        row: 3,
        col: 6,
        answer: "OPOSICAO",
        clue: "Conjunto de partidos ou candidatos que se posicionam contra o governo eleito.",
      },
    ],
  },
  {
    slug: "eleicoes-democracia",
    date: "2026-10-01",
    theme: "Eleições e Democracia",
    entries: [
      {
        number: 1,
        direction: "down",
        row: 0,
        col: 0,
        answer: "ELEITOR",
        clue: "Cidadão que possui direito de voto e pode escolher seus representantes.",
      },
      {
        number: 2,
        direction: "down",
        row: 0,
        col: 2,
        answer: "DEMOCRACIA",
        clue: "Sistema de governo em que o poder emana do povo, exercido diretamente ou por representantes.",
      },
      {
        number: 3,
        direction: "down",
        row: 0,
        col: 6,
        answer: "OPOSICAO",
        clue: "Partidos ou candidatos que se posicionam contra as políticas do governo eleito.",
      },
      {
        number: 4,
        direction: "across",
        row: 2,
        col: 0,
        answer: "ELEICAO",
        clue: "Processo democrático pelo qual os cidadãos escolhem seus representantes pelo voto.",
      },
      {
        number: 5,
        direction: "down",
        row: 2,
        col: 4,
        answer: "CICLO",
        clue: "Sequência de eventos ou fenômenos que se repetem na mesma ordem e duração.",
      },
    ],
  },
  {
    slug: "principios-da-administracao-publica",
    date: "2026-10-20",
    theme: "Princípios da Administração Pública",
    entries: [
      {
        number: 1,
        direction: "down",
        row: 0,
        col: 0,
        answer: "CONTROLE",
        clue: "Atividade de fiscalizar e acompanhar a execução das ações do Estado para cumprir os fins públicos.",
      },
      {
        number: 2,
        direction: "down",
        row: 0,
        col: 2,
        answer: "MORALIDADE",
        clue: "Exigência de honestidade, probidade e boa-fé na atuação administrativa.",
      },
      {
        number: 3,
        direction: "across",
        row: 3,
        col: 0,
        answer: "TRANSPARENCIA",
        clue: "Princípio que exige clareza, publicidade e acessibilidade das ações da administração pública.",
      },
      {
        number: 4,
        direction: "down",
        row: 0,
        col: 6,
        answer: "LEGALIDADE",
        clue: "Ato administrativo deve estar em conformidade com a lei e o ordenamento jurídico.",
      },
    ],
  },
  {
    slug: "solidariedade",
    date: "2026-12-31",
    theme: "Solidariedade",
    entries: [
      {
        number: 1,
        direction: "down",
        row: 0,
        col: 0,
        answer: "SENSIBILIDADE",
        clue: "Capacidade de perceber o sofrimento alheio e se importar com ele.",
      },
      {
        number: 1,
        direction: "across",
        row: 3,
        col: 0,
        answer: "SOLIDARIEDADE",
        clue: "Compromisso de apoiar uns aos outros em momentos difíceis.",
      },
      {
        number: 2,
        direction: "down",
        row: 0,
        col: 4,
        answer: "AJUDA",
        clue: "Apoio oferecido a quem enfrenta uma dificuldade.",
      },
      {
        number: 3,
        direction: "down",
        row: 0,
        col: 6,
        answer: "AMOR",
        clue: "Sentimento de cuidado, afeição e vínculo com o próximo.",
      },
      {
        number: 4,
        direction: "down",
        row: 0,
        col: 7,
        answer: "PEDIDO",
        clue: "Solicitação feita a alguém para obter ajuda ou uma necessidade.",
      },
      {
        number: 5,
        direction: "down",
        row: 0,
        col: 8,
        answer: "SEMELHANTE",
        clue: "Pessoa considerada próxima ou igual aos demais na dignidade humana.",
      },
      {
        number: 6,
        direction: "down",
        row: 0,
        col: 10,
        answer: "IGUALDADE",
        clue: "Direito de todas as pessoas terem tratamento justo e digno.",
      },
      {
        number: 7,
        direction: "down",
        row: 2,
        col: 2,
        answer: "ALIANCA",
        clue: "Acordo de compromisso entre pessoas que se unem por uma causa.",
      },
    ],
  },
];

export interface CrosswordCell {
  letter: string | null;
  number: number | null;
}

export interface CrosswordGrid {
  rows: number;
  cols: number;
  cells: CrosswordCell[][];
}

export function buildCrosswordGrid(puzzle: CrosswordPuzzle): CrosswordGrid {
  let rows = 0;
  let cols = 0;
  for (const entry of puzzle.entries) {
    const endRow = entry.direction === "down" ? entry.row + entry.answer.length - 1 : entry.row;
    const endCol = entry.direction === "across" ? entry.col + entry.answer.length - 1 : entry.col;
    rows = Math.max(rows, endRow + 1);
    cols = Math.max(cols, endCol + 1);
  }

  const cells: CrosswordCell[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({ letter: null, number: null }))
  );

  for (const entry of puzzle.entries) {
    for (let i = 0; i < entry.answer.length; i++) {
      const r = entry.direction === "down" ? entry.row + i : entry.row;
      const c = entry.direction === "across" ? entry.col + i : entry.col;
      cells[r][c].letter = entry.answer[i];
    }
    const start = cells[entry.row][entry.col];
    if (start.number === null || entry.number < start.number) {
      start.number = entry.number;
    }
  }

  return { rows, cols, cells };
}

function todayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Todas as edições já publicadas (data <= referência), da mais recente para a
 *  mais antiga — usado pela página de arquivo para listar e navegar entre as
 *  edições passadas em vez de simplesmente descartá-las quando uma nova sai. */
export function getCrosswordArchive(
  puzzles: CrosswordPuzzle[],
  referenceDate: string = todayIso()
): CrosswordPuzzle[] {
  return puzzles.filter((p) => p.date <= referenceDate).sort((a, b) => b.date.localeCompare(a.date));
}

/** A "edição de hoje" é sempre a publicação mais recente com data <= hoje —
 *  assim ela permanece no ar até a próxima ser publicada, como um jornal real.
 *  Aceita uma data de referência opcional (default: hoje) para casar uma
 *  edição de jornal específica com a cruzada que estava no ar naquela data. */
export function getLatestCrossword(
  puzzles: CrosswordPuzzle[],
  referenceDate: string = todayIso()
): CrosswordPuzzle | null {
  const eligible = getCrosswordArchive(puzzles, referenceDate);
  return eligible[0] ?? puzzles[0] ?? null;
}
