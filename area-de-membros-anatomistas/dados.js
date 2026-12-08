// O conteúdo da área: cada atividade é uma página do PDF.
// Para acrescentar uma atividade nova, ponha a imagem em paginas/, a miniatura em miniaturas/,
// o PDF em pdf/ e uma linha aqui.
window.MODULOS = [
  {
    id: 'aprender', titulo: 'Conhecendo o corpo', emoji: '📖', cor: '#E8474F',
    descricao: 'Leia junto com um adulto e descubra para que serve cada parte.',
    atividades: [
      ['p05', 'Partes do corpo e órgãos'],
      ['p06', 'Cabeça, cérebro e coração'],
      ['p07', 'Pulmões, estômago e fígado'],
      ['p08', 'Rim, intestinos e pâncreas'],
      ['p09', 'Braços, mãos e pés'],
      ['p10', 'Pele, ossos e músculos'],
    ],
  },
  {
    id: 'nomear', titulo: 'Nomeie as partes', emoji: '✏️', cor: '#7C5CE0',
    descricao: 'Escreva o nome de cada órgão no quadrinho.',
    atividades: [
      ['p02', 'Nomeie os órgãos 1'],
      ['p03', 'Nomeie os órgãos 2'],
      ['p04', 'Nomeie as partes do rosto e do corpo'],
    ],
  },
  {
    id: 'combinar', titulo: 'Vamos combinar', emoji: '🔗', cor: '#2BA8A0',
    descricao: 'Ligue cada parte do corpo ao objeto que combina com ela.',
    atividades: [
      ['p11', 'Combinar 1'],
      ['p12', 'Combinar 2'],
    ],
  },
  {
    id: 'colorir', titulo: 'Vamos colorir', emoji: '🖍️', cor: '#F28C28',
    descricao: 'Imprima e pinte com as cores que quiser.',
    atividades: [
      ['p13', 'Menino'], ['p14', 'Menina'], ['p15', 'Coração'], ['p16', 'Olhos'],
      ['p17', 'Nariz'], ['p18', 'Orelha'], ['p19', 'Boca'], ['p20', 'Mão'],
      ['p21', 'Pé'], ['p22', 'Rins'], ['p23', 'Pâncreas'], ['p24', 'Fígado'],
      ['p25', 'Estômago'], ['p26', 'Intestinos'], ['p27', 'Cérebro'],
    ],
  },
  {
    id: 'desenhar', titulo: 'Vamos desenhar', emoji: '🎨', cor: '#E0559A',
    descricao: 'Olhe o modelo no cantinho e desenhe do seu jeito.',
    atividades: [
      ['p28', 'Menino'], ['p29', 'Menina'], ['p30', 'Olhos'], ['p31', 'Coração'],
      ['p32', 'Cérebro'], ['p33', 'Rins'], ['p34', 'Pâncreas'], ['p35', 'Pulmões'],
      ['p36', 'Fígado'], ['p37', 'Mãos'], ['p38', 'Pés'], ['p39', 'Boca'], ['p40', 'Cabelo'],
    ],
  },
  {
    id: 'completar', titulo: 'Vamos completar', emoji: '🔤', cor: '#3B6FD8',
    descricao: 'Descubra as letras que faltam no nome de cada órgão.',
    atividades: [
      ['p41', 'Pulmões e coração'],
      ['p42', 'Língua e olhos'],
      ['p43', 'Fígado e rim'],
      ['p44', 'Boca e nariz'],
      ['p45', 'Orelha e mãos'],
      ['p46', 'Estômago e cérebro'],
    ],
  },
]

// Os bônus: aparecem numa seção própria e têm o progresso deles, separado das 45 atividades.
// largura/altura = proporção da página (A4).
window.BONUS = [
  {
    id: 'bonus1', titulo: 'Flashcards dos Pequenos Anatomistas', emoji: '🗂️', cor: '#E8474F', rotulo: 'Bônus 1',
    descricao: '80 cartas com o nome de cada parte do corpo. Imprima, recorte e brinque de adivinhar!',
    pdfCompleto: 'pdf/bonus-1-flashcards.pdf', largura: 595, altura: 842, verbo: 'Já estudei!',
    atividades: [
      ['b1-01', 'Órgãos vitais'], ['b1-02', 'Sistema digestório'], ['b1-03', 'Outros órgãos'],
      ['b1-04', 'Respiração e circulação'], ['b1-05', 'Esqueleto'], ['b1-06', 'Braço, mão, perna e pé'],
      ['b1-07', 'Ombro, cotovelo, joelho e tornozelo'], ['b1-08', 'Cinco sentidos'], ['b1-09', 'Músculos e proteção'],
      ['b1-10', 'Cabeça, pescoço, tórax e abdômen'], ['b1-11', 'Sistema nervoso'], ['b1-12', 'Mais ossos'],
      ['b1-13', 'Tronco'], ['b1-14', 'Mãos e pés'], ['b1-15', 'Rosto'], ['b1-16', 'Respiração'],
      ['b1-17', 'Digestão'], ['b1-18', 'Proteção do corpo'], ['b1-19', 'Mais músculos'], ['b1-20', 'Sangue'],
    ],
  },
  {
    id: 'bonus2', titulo: 'Meu Corpo em Cores', emoji: '🌈', cor: '#7C5CE0', rotulo: 'Bônus 2',
    descricao: '36 páginas para colorir: o esqueleto, o caminho da comida, do ar e do sangue.',
    pdfCompleto: 'pdf/bonus-2-meu-corpo-em-cores.pdf', largura: 595, altura: 842,
    atividades: [
      ['b2-01', 'Esqueleto de frente e de costas'], ['b2-02', 'Ossos das pernas, mãos e pés'],
      ['b2-03', 'Articulações'], ['b2-04', 'Crânio, coluna e costelas'],
      ['b2-05', 'Clavícula, escápula, rádio e tíbia'], ['b2-06', 'Dentes, vértebras e fêmur'],
      ['b2-07', 'Sistema digestório'], ['b2-08', 'Boca e dentes'], ['b2-09', 'Esôfago'], ['b2-10', 'Estômago'],
      ['b2-11', 'Fígado e vesícula'], ['b2-12', 'Pâncreas'], ['b2-13', 'Intestino delgado'],
      ['b2-14', 'Intestino grosso'], ['b2-15', 'Caminho do alimento'], ['b2-16', 'Órgãos da digestão'],
      ['b2-17', 'Sistema respiratório'], ['b2-18', 'Nariz'], ['b2-19', 'Faringe'], ['b2-20', 'Laringe'],
      ['b2-21', 'Traqueia'], ['b2-22', 'Brônquios'], ['b2-23', 'Bronquíolos'], ['b2-24', 'Alvéolos'],
      ['b2-25', 'Pulmões'], ['b2-26', 'Diafragma'], ['b2-27', 'Sistema circulatório'], ['b2-28', 'Coração'],
      ['b2-29', 'Sangue'], ['b2-30', 'Artérias'], ['b2-31', 'Veias'], ['b2-32', 'Capilares'],
      ['b2-33', 'Glóbulos vermelhos'], ['b2-34', 'Glóbulos brancos'], ['b2-35', 'Plaquetas'],
      ['b2-36', 'Batimentos do coração'],
    ],
  },
]

// Palavras extras para a busca: o que aparece DENTRO de cada página e não está no título.
window.PALAVRAS = {
  p05: 'cabeça braços pernas mãos órgãos', p06: 'olhos ouvidos nariz boca',
  p02: 'estômago pele pulmões rins', p03: 'pés intestino pâncreas coração',
  p04: 'olhos orelha coração cabelo boca mão nariz pernas pés',
  p11: 'cabelo boca nariz', p12: 'mão olhos pés pernas',
  'b1-01': 'coração pulmões cérebro estômago', 'b1-02': 'boca esôfago fígado intestinos',
  'b1-03': 'rins rim bexiga pâncreas baço', 'b1-04': 'traqueia brônquios artérias veias',
  'b1-05': 'crânio coluna costelas fêmur ossos', 'b1-06': 'braço mão perna pé',
  'b1-07': 'ombro cotovelo joelho tornozelo', 'b1-08': 'olhos ouvidos nariz língua',
  'b1-09': 'músculos pele dentes sangue', 'b1-10': 'cabeça pescoço tórax abdômen',
  'b1-11': 'medula espinhal neurônios nervos cerebelo', 'b1-12': 'mandíbula pelve tíbia úmero ossos',
  'b1-13': 'peito costas cintura quadril', 'b1-14': 'dedos polegar calcanhar punho',
  'b1-15': 'testa bochecha queixo orelha', 'b1-16': 'faringe laringe diafragma alvéolos',
  'b1-17': 'vesícula biliar apêndice intestino delgado intestino grosso', 'b1-18': 'cabelos unhas cílios sobrancelhas',
  'b1-19': 'bíceps tríceps abdominais panturrilha', 'b1-20': 'plaquetas plasma glóbulos vermelhos glóbulos brancos',
  'b2-01': 'esqueleto peito bacia ossos', 'b2-02': 'esqueleto completo ossos', 'b2-03': 'cotovelo joelho ombro',
  'b2-04': 'ossos dos braços', 'b2-05': 'fíbula ulna ossos', 'b2-06': 'tíbia ossos',
}
