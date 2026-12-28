/*
 * Conteúdo central do site. Para atualizar textos, fotos, resultados,
 * vídeos ou depoimentos, edite apenas este arquivo (veja CONTEUDO.md).
 */

export type Photo = {
  src: string
  alt: string
  width: number
  height: number
}

export type ResultPair = {
  id: string
  label: string
  before: Photo
  after: Photo
}

export type Video = {
  id: string
  title: string
  src: string
  poster?: string
  muted?: boolean
}

export type Procedure = {
  slug: string
  name: string
  short: string
  headline: string
  headlineAccent: string
  intro: string
  forWhom: string[]
  approachTitle: string
  approach: string
  expect: string[]
  cover: Photo
  results: ResultPair[]
  videos: Video[]
}

export const doctor = {
  name: 'Dr. Luís Fernando Andrade',
  shortName: 'Dr. Luís Fernando',
  role: 'Cirurgião-dentista',
  specialty: 'Harmonização orofacial, estética regenerativa e odontologia estética',
  cro: 'CRO-SP 146.862',
  bio: [
    'Dr. Luís Fernando Andrade é cirurgião-dentista, com atuação em Harmonização Orofacial, estética regenerativa e odontologia estética. Possui mais de 15 anos de experiência na área da saúde e da estética, com uma trajetória dedicada ao cuidado, à valorização da autoestima e ao bem-estar. Ao longo de sua carreira, já realizou atendimentos a mais de 2.000 pacientes.',
    'Sua abordagem integra conhecimento científico, experiência clínica, planejamento individualizado e técnicas contemporâneas, priorizando a naturalidade, a segurança e o respeito às características anatômicas de cada paciente.',
    'Além da atuação clínica, é professor de pós-graduação na área de Harmonização Orofacial, participando da formação e atualização de profissionais.',
  ],
  philosophy:
    'Mais do que transformar aparência, meu propósito é fazer você se sentir bem consigo mesmo.',
  approach:
    'Cada tratamento é pensado de forma individualizada, respeitando sua essência, naturalidade e autoestima.',
  credentials: [
    'Cirurgião-dentista · CRO-SP 146.862',
    'Especialista em harmonização orofacial e estética facial',
    'Atuação em estética regenerativa e odontologia estética',
    'Mais de 15 anos na área da saúde e estética',
    'Mais de 2.000 pacientes atendidos',
    'Professor de pós-graduação em harmonização orofacial',
  ],
}

export const contact = {
  whatsappNumber: '5511963519834',
  phoneDisplay: '(11) 96351-9834',
  instagram: 'https://www.instagram.com/dr.luisfandrade',
  instagramHandle: '@dr.luisfandrade',
  facebook: 'https://www.facebook.com/dr.luisfandrade',
  address: 'Av. Brigadeiro Luís Antônio, 2466, cj. 32',
  district: 'Jardim Paulista · São Paulo/SP',
  locationNote: 'Próximo à Avenida Paulista',
  hours: [
    { days: 'Segunda a sexta', time: '9h às 19h' },
    { days: 'Sábado', time: '9h às 13h' },
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Brigadeiro+Lu%C3%ADs+Ant%C3%B4nio%2C+2466+-+Jardim+Paulista%2C+S%C3%A3o+Paulo+-+SP',
  mapsEmbed:
    'https://www.google.com/maps?q=Av.+Brigadeiro+Lu%C3%ADs+Ant%C3%B4nio,+2466,+Jardim+Paulista,+S%C3%A3o+Paulo&output=embed',
  company: 'Dr. Luis Fernando Andrade LTDA',
  cnpj: '47.614.371/0001-27',
}

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${contact.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const stats = [
  { value: '+15', label: 'anos na saúde e estética' },
  { value: '+2.000', label: 'pacientes atendidos' },
  { value: '5,0', label: 'nota no Google' },
]

const p = (src: string, alt: string, width: number, height: number): Photo => ({
  src,
  alt,
  width,
  height,
})

export const portraits = {
  hero: p('/images/doutor/retrato-branco-sorriso.jpg', 'Dr. Luís Fernando Andrade sorrindo, de jaleco branco', 1800, 2652),
  about: p('/images/doutor/retrato-branco-perfil.jpg', 'Dr. Luís Fernando Andrade em pé, olhando para o lado', 1800, 2700),
  aboutDetail: p('/images/doutor/retrato-branco-sentado-sorriso.jpg', 'Dr. Luís Fernando Andrade sentado, sorrindo', 1800, 2846),
  approach: p('/images/doutor/retrato-branco-sentado-perfil.jpg', 'Dr. Luís Fernando Andrade sentado, de perfil', 1800, 2700),
  mentoria: p('/images/doutor/retrato-azul-sorriso.jpg', 'Dr. Luís Fernando Andrade de blazer azul, sorrindo', 1800, 2700),
  mentoriaAlt: p('/images/mentoria/mentoria-clinica-doutor.jpg', 'Dr. Luís Fernando orientando profissionais durante um procedimento na clínica', 1800, 2400),
  mentoriaFeature: p('/images/mentoria/mentoria-clinica-doutor.jpg', 'Dr. Luís Fernando orientando profissionais durante um procedimento na clínica', 1800, 2400),
  mentoriaOther: p('/images/doutor/retrato-azul-sentado.jpg', 'Dr. Luís Fernando Andrade de blazer azul, sentado', 1800, 2532),
  contact: p('/images/doutor/retrato-branco-poltrona.jpg', 'Dr. Luís Fernando Andrade sentado em uma poltrona', 1800, 2648),
  procedureA: p('/images/doutor/retrato-azul-perfil.jpg', 'Dr. Luís Fernando Andrade de perfil', 1800, 2700),
  procedureB: p('/images/doutor/retrato-azul-olhar.jpg', 'Dr. Luís Fernando Andrade olhando para baixo', 1800, 2634),
  procedureC: p('/images/doutor/retrato-branco-bracos-cruzados.jpg', 'Dr. Luís Fernando Andrade de braços cruzados', 1800, 2700),
}

const pair = (
  folder: string,
  n: number,
  label: string,
  region: string,
  size: [number, number],
  sizeAfter: [number, number],
): ResultPair => ({
  id: `${folder}-${n}`,
  label,
  before: p(`/images/resultados/${folder}/caso-${n}-antes.jpg`, `${region} antes do procedimento, ${label.toLowerCase()}`, size[0], size[1]),
  after: p(`/images/resultados/${folder}/caso-${n}-depois.jpg`, `${region} depois do procedimento, ${label.toLowerCase()}`, sizeAfter[0], sizeAfter[1]),
})

export const procedures: Procedure[] = [
  {
    slug: 'blefaro-peel',
    name: 'Blefaro Peel',
    short: 'Para o olhar pesado, mesmo depois de uma boa noite de sono.',
    headline: 'Um olhar mais leve,',
    headlineAccent: 'sem cirurgia e sem corte.',
    intro:
      'O Blefaro Peel é um tratamento que ajuda a renovar a pele ao redor dos olhos, suavizando rugas finas, melhorando a textura e reduzindo sinais de envelhecimento. O resultado é uma pele com aparência mais uniforme, firme e revitalizada, valorizando a naturalidade do olhar.',
    forWhom: [
      'Olhar cansado mesmo descansada',
      'Pálpebra pesada ou caída',
      'Pele fina e marcada ao redor dos olhos',
      'Quer suavizar sem cirurgia',
    ],
    approachTitle: 'Antes de aplicar qualquer coisa, uma consulta da sua pele.',
    approach:
      'O Dr. Luís Fernando consulta sua pele e te diz com honestidade o que faz sentido no seu caso. A indicação vem da avaliação, nunca de um protocolo repetido.',
    expect: [
      'Consulta da pele antes de qualquer decisão',
      'Orientação honesta sobre o que faz sentido para você',
      'Procedimento sem cirurgia e sem corte',
      'Acompanhamento depois, não só na aplicação',
    ],
    cover: p('/images/resultados/blefaro-peel/caso-1-depois.jpg', 'Resultado do caso 01 de Blefaro Peel', 1304, 624),
    results: [
      pair('blefaro-peel', 1, 'Caso 01', 'Região dos olhos', [1304, 597], [1304, 624]),
      pair('blefaro-peel', 2, 'Caso 02', 'Região dos olhos', [1304, 584], [1304, 554]),
      pair('blefaro-peel', 3, 'Caso 03', 'Região dos olhos', [1304, 575], [1304, 586]),
      pair('blefaro-peel', 4, 'Caso 04', 'Região dos olhos', [1304, 562], [1304, 562]),
    ],
    videos: [
      { id: 'blefaro-peel-video', title: 'Blefaro Peel: procedimento', src: '/videos/procedimentos/IMG_3848.MOV', muted: true },
    ],
  },
  {
    slug: 'preenchimento-labial',
    name: 'Preenchimento labial',
    short: 'Lábios na medida do seu rosto, sem resultado artificial.',
    headline: 'Lábios na medida do seu rosto,',
    headlineAccent: 'sem aquele resultado artificial.',
    intro:
      'Quase ninguém que procura preenchimento quer boca grande. Quer contorno, hidratação e proporção, sem que fique na cara que mexeu.',
    forWhom: [
      'Lábio fino ou sem contorno',
      'Quer hidratação e definição',
      'Tem medo de ficar artificial',
    ],
    approachTitle: 'Proporção estudada, não um padrão repetido.',
    approach:
      'A quantidade, o ponto de aplicação e o tipo de ácido hialurônico saem da sua consulta, não de um padrão repetido em todo mundo. O Dr. Luís estuda as proporções da boca e do terço inferior do rosto antes de propor qualquer coisa.',
    expect: [
      'Especialista em harmonização orofacial',
      'Estudo das proporções da boca e do terço inferior do rosto',
      'Plano definido a partir do seu rosto',
      'Técnica que ele também ensina a outros profissionais',
    ],
    cover: p('/images/resultados/preenchimento-labial/caso-1-depois.jpg', 'Resultado do caso 01 de preenchimento labial', 1402, 668),
    results: [
      pair('preenchimento-labial', 1, 'Caso 01', 'Lábios', [1399, 666], [1402, 668]),
      pair('preenchimento-labial', 2, 'Caso 02', 'Lábios', [1466, 698], [1470, 700]),
    ],
    videos: [
      { id: 'preenchimento-labial-video', title: 'Preenchimento labial: procedimento', src: '/videos/procedimentos/006722f38c0e4f0b8911ab144d4c5d26.mov', muted: true },
    ],
  },
  {
    slug: 'harmonizacao-orofacial',
    name: 'Harmonização orofacial',
    short: 'O rosto entendido como um todo, com proporção e naturalidade.',
    headline: 'Equilíbrio para o rosto,',
    headlineAccent: 'respeitando seus traços.',
    intro:
      'A harmonização orofacial é uma especialidade reconhecida do cirurgião-dentista, focada nas proporções da face e da boca. O objetivo é valorizar sua beleza e identidade, evitando excessos.',
    forWhom: [
      'Quer um rosto mais equilibrado e descansado',
      'Busca resultado natural, sem padrão de fábrica',
      'Prefere um plano pensado para o rosto inteiro',
    ],
    approachTitle: 'Primeiro entender o rosto. Depois, decidir.',
    approach:
      'A consulta é individualizada e focada em entender suas queixas, objetivos e características faciais para criar um plano personalizado. O que vai ser feito, em qual ordem e com qual produto é definido a partir do seu rosto.',
    expect: [
      'Avaliação das proporções da face e da boca',
      'Plano individual, sem pacote padrão',
      'Produtos regularizados e protocolos atualizados',
      'Acompanhamento depois do procedimento',
    ],
    cover: p('/images/procedimentos/harmonizacao-orofacial/caso-06-antes-e-depois.png', 'Antes e depois de harmonização orofacial, comparação frontal do rosto', 1254, 1254),
    results: [],
    videos: [
      { id: 'procedimento-destaque', title: 'Um procedimento na clínica', src: '/videos/procedimentos/ele-gostou-desse-video.mp4', muted: false },
    ],
  },
  {
    slug: 'lentes-em-resina',
    name: 'Lentes em resina',
    short: 'Forma, cor e proporção do sorriso planejadas com delicadeza.',
    headline: 'Um sorriso que conversa',
    headlineAccent: 'com o seu rosto.',
    intro:
      'As lentes em resina ajustam forma, cor e proporção dos dentes para um sorriso mais harmônico. O planejamento considera o rosto, os lábios e a expressão de cada paciente.',
    forWhom: [
      'Quer melhorar forma ou cor dos dentes',
      'Busca um sorriso mais harmônico e natural',
      'Prefere conversar sobre as possibilidades antes de decidir',
    ],
    approachTitle: 'O sorriso planejado junto com a face.',
    approach:
      'Como cirurgião-dentista e especialista em harmonização orofacial, o Dr. Luís Fernando avalia o sorriso dentro do contexto do rosto. A indicação e o plano são definidos na consulta.',
    expect: [
      'Avaliação do sorriso e da face',
      'Indicação honesta para o seu caso',
      'Planejamento individual',
      'Orientação sobre cuidados e manutenção',
    ],
    cover: p('/images/clinica/consultorio-7.jpg', 'Cadeira odontológica no consultório', 960, 1280),
    results: [],
    videos: [
      { id: 'lentes-resina-1', title: 'Lentes em resina: resultado', src: '/videos/lentes-em-resina/1FD7AB42-7E44-49DC-ACCC-5523D3AC4E58.mov', muted: true },
      { id: 'lentes-resina-2', title: 'Lentes em resina: procedimento', src: '/videos/lentes-em-resina/466b649c28e743acaba7bb00ed8e77a8.mov', muted: true },
      { id: 'lentes-resina-3', title: 'Lentes em resina: detalhes do sorriso', src: '/videos/lentes-em-resina/82E9BF5F-9473-4C28-BD21-476C82BE1A12.mov', muted: true },
      { id: 'lentes-resina-4', title: 'Lentes em resina: acompanhamento', src: '/videos/lentes-em-resina/f1d74faee071431abc29721dcbd193bb.mov', muted: true },
      { id: 'lentes-resina-zip', title: 'Lentes em resina: procedimento na clínica', src: '/videos/procedimentos/49dd523fcad84942a7fb9a1a311b1d42.mov', muted: true },
    ],
  },
  {
    slug: 'microagulhamento',
    name: 'Microagulhamento',
    short: 'Renovação celular e estímulo ao colágeno para cuidar da qualidade da pele.',
    headline: 'Pele renovada,',
    headlineAccent: 'com estímulo ao colágeno.',
    intro:
      'Procedimento que estimula a renovação celular e a produção de colágeno, podendo ser associado a ativos como PDRN e Exossomos. Indicado para melhorar a textura, uniformidade, firmeza e qualidade da pele, além de auxiliar no tratamento de cicatrizes de acne, poros dilatados e linhas finas.',
    forWhom: [
      'Busca melhorar a textura e a uniformidade da pele',
      'Quer cuidar da firmeza e da qualidade da pele',
      'Tem cicatrizes de acne, poros dilatados ou linhas finas',
    ],
    approachTitle: 'Cada pele pede uma avaliação e um plano individual.',
    approach:
      'A indicação considera as características da sua pele e o que você deseja cuidar. A possibilidade de associar ativos como PDRN e Exossomos é avaliada na consulta.',
    expect: [
      'Estímulo à renovação celular e à produção de colágeno',
      'Possibilidade de associação com PDRN e Exossomos',
      'Cuidado com textura, uniformidade, firmeza e qualidade da pele',
      'Avaliação individual de cicatrizes, poros e linhas finas',
    ],
    cover: p('/images/procedimentos/microagulhamento/caso-02-acne.webp', 'Antes e depois de microagulhamento em pele com cicatrizes de acne', 1536, 1488),
    results: [],
    videos: [
      { id: 'microagulhamento-procedimento', title: 'Microagulhamento: procedimento', src: '/videos/procedimentos/microagulhamento/IMG_2645.MOV', poster: '/images/procedimentos/microagulhamento/caso-02-acne.webp', muted: true },
    ],
  },
  {
    slug: 'peelings-quimicos',
    name: 'Peelings químicos',
    short: 'Renovação da pele com indicação individual.',
    headline: 'Pele renovada,',
    headlineAccent: 'com indicação para o seu caso.',
    intro:
      'Os peelings químicos promovem a renovação controlada da pele. O tipo e a intensidade dependem da sua pele, dos seus objetivos e da sua rotina.',
    forWhom: [
      'Quer uma pele com aspecto mais uniforme',
      'Deseja cuidar da textura e do viço',
      'Prefere uma indicação feita após avaliação',
    ],
    approachTitle: 'Sua pele avaliada antes de qualquer indicação.',
    approach:
      'O Dr. Luís Fernando avalia o seu caso, escuta o que te incomoda e te diz com franqueza o que é indicado para você. O tempo de recuperação e os resultados variam conforme cada caso e são detalhados na consulta.',
    expect: [
      'Avaliação da pele',
      'Explicação clara das opções',
      'Orientação de cuidados antes e depois',
      'Acompanhamento do processo',
    ],
    cover: p('/images/procedimentos/peelings-quimicos/966417475_2283906289194916_4822198902968057962_n.webp', 'Antes e depois de peeling químico, mulher de blusa azul e vermelha', 1600, 1600),
    results: [],
    videos: [
      { id: 'peeling-drive', title: 'Peeling químico: procedimento e resultado', src: '/videos/peelings-quimicos/copy_F55FE866-F552-463A-AAFE-28C281877D38.mov', poster: '/images/procedimentos/peelings-quimicos/966417475_2283906289194916_4822198902968057962_n.webp', muted: true },
      { id: 'peeling-zip', title: 'Peeling químico: procedimento na clínica', src: '/videos/procedimentos/IMG_1492.mov', muted: true },
    ],
  },
]

export function getProcedure(slug: string) {
  return procedures.find((item) => item.slug === slug)
}

export const mentoria = {
  name: 'Mentoria VIP',
  kicker: 'Para profissionais',
  headline: 'Estética avançada,',
  headlineAccent: 'ensinada por quem pratica.',
  intro:
    'Além da atuação clínica, o Dr. Luís Fernando também é professor de pós-graduação na área de Harmonização Orofacial e compartilha sua experiência e conhecimento com outros profissionais por meio de mentorias em estética avançada, contribuindo para o aprimoramento técnico e o desenvolvimento de um olhar clínico mais apurado, sempre com foco em ciência, segurança e naturalidade.',
  forWhom: [
    'Profissionais da saúde que atuam ou querem atuar com estética facial',
    'Quem busca aprofundar técnica com acompanhamento próximo',
    'Quem valoriza resultados naturais e atendimento individual',
  ],
  pillars: [
    {
      title: 'Experiência real de consultório',
      text: 'Mais de 15 anos na área da saúde e estética e mais de 2.000 pacientes atendidos.',
    },
    {
      title: 'Técnica com critério',
      text: 'A mesma abordagem aplicada no consultório: consulta, plano individual e execução com foco em naturalidade.',
    },
    {
      title: 'Contato direto',
      text: 'Formato, conteúdo e próximas turmas são apresentados diretamente pela equipe.',
    },
  ],
  whatsappMessage:
    'Olá! Sou profissional da área e tenho interesse na Mentoria VIP do Dr. Luís Fernando. Gostaria de saber mais.',
  photos: [] as Photo[],
  videos: [
    { id: 'aula-1', title: 'Aula de pós-graduação', src: '/videos/aulas/v1c044g50000dblnoenog65ih4s7vk00.mp4', poster: '/images/mentoria/video-covers/aula-pos-graduacao-01.jpg' },
    { id: 'aula-2', title: 'Aula de pós-graduação', src: '/videos/aulas/v14044g50000dcaaa9nog65ooi5brs20.mp4', poster: '/images/mentoria/video-covers/aula-pos-graduacao-02.jpg' },
    { id: 'mentoria-1', title: 'Mentoria VIP', src: '/videos/mentoria/copy_7C57C974-47AC-47D1-AC49-68A5A31159D1.MOV', poster: '/images/mentoria/video-covers/mentoria-procedimento.jpg' },
    { id: 'mentoria-2', title: 'Mentoria VIP', src: '/videos/mentoria/IMG_1559.mov', poster: '/images/mentoria/video-covers/mentoria-clinica.jpg' },
    { id: 'mentoria-3', title: 'Mentoria VIP', src: '/videos/mentoria/IMG_1562.mov', poster: '/images/mentoria/video-covers/depoimento-mentoria.jpg' },
  ],
}

export const approachSteps = [
  {
    title: 'Consulta de verdade',
    text: 'O Dr. Luís Fernando examina seu rosto, escuta o que te incomoda e te diz o que é indicado de fato. Se não for o caso, ele é honesto e fala.',
  },
  {
    title: 'Plano individual',
    text: 'Nada de pacote padrão. O que vai ser feito, em qual ordem e com qual produto é definido a partir do seu rosto.',
  },
  {
    title: 'Execução com critério',
    text: 'Procedimento conduzido por quem faz isso há mais de 15 anos e ainda ensina outros profissionais, em ambiente reservado e com foco em resultado natural.',
  },
]

export const clinicPhotos: (Photo & { caption: string })[] = [
  { ...p('/images/clinica/consultorio-1.jpg', 'Recepção do consultório com poltrona e logotipo', 1200, 1600), caption: 'Recepção' },
  { ...p('/images/clinica/consultorio-6.jpg', 'Sala de consulta com mesa e poltronas', 960, 1280), caption: 'Sala de consulta' },
  { ...p('/images/clinica/consultorio-4.jpg', 'Corredor com iluminação linear', 1200, 1600), caption: 'Corredor' },
  { ...p('/images/clinica/consultorio-8.jpg', 'Sala clínica com obra de arte e certificados', 960, 1280), caption: 'Sala clínica' },
  { ...p('/images/clinica/consultorio-2.jpg', 'Espaço café do consultório', 1200, 1600), caption: 'Espaço café' },
  { ...p('/images/clinica/consultorio-5.jpg', 'Lavabo com espelho dourado', 960, 1280), caption: 'Lavabo' },
  { ...p('/images/clinica/consultorio-7.jpg', 'Detalhe de uma sala da clínica', 960, 1280), caption: 'Detalhe da clínica' },
  { ...p('/images/clinica/consultorio-9.jpg', 'Ambiente clínico do consultório', 960, 1280), caption: 'Ambiente clínico' },
]

export const clinicHighlights = [
  'Atendimento individual e reservado, sem sala de espera lotada',
  'Consulta conduzida do começo ao fim pelo próprio Dr. Luís Fernando',
  'Ambiente pensado para quem valoriza discrição',
]

// Depoimentos reproduzidos do site atual. Confirmar a origem (Google) com o doutor.
export const testimonials = [
  {
    name: 'Mariana S.',
    text: 'Profissional excepcional. Resultado super natural no preenchimento labial, ninguém percebeu que fiz, só notaram que estou diferente. Dr. Luís é honesto e não empurra procedimento.',
  },
  {
    name: 'Carolina A.',
    text: 'Fiz o blefaro peel e o resultado superou minha expectativa. Olhar mais descansado sem perder a expressão. Atendimento impecável do início ao fim.',
  },
  {
    name: 'Camila T.',
    text: 'Dr. Luís é técnico, didático e honesto. Disse que eu não precisava de tudo que eu queria fazer e me orientou no que realmente fazia sentido.',
  },
  {
    name: 'Beatriz L.',
    text: 'Confiei a minha estética facial a ele e não me arrependo. Consulta muito detalhada, ele explica tudo e respeita os limites do seu rosto.',
  },
  {
    name: 'Renata D.',
    text: 'Atendimento de outro nível. Ele realmente escuta antes de propor qualquer coisa. Saí da consulta com a sensação de que estava em boas mãos.',
  },
  {
    name: 'Gabriela O.',
    text: 'Já fiz vários procedimentos com ele e sempre saio satisfeita. Ele entende o rosto como um todo, não trata só uma região isolada.',
  },
]

export const faq = [
  {
    q: 'Por que fazer esses procedimentos com um Cirurgião Dentista?',
    a: 'Harmonização orofacial é especialidade reconhecida do cirurgião-dentista, focada nas proporções da face e da boca. O Dr. Luís Fernando é especialista na área e ainda forma outros profissionais nela.',
  },
  {
    q: 'O resultado fica natural mesmo?',
    a: 'Naturalidade é o ponto central do trabalho. A quantidade e a técnica são calibradas para o seu rosto, não para um padrão aplicado em todo mundo.',
  },
  {
    q: 'Como funciona a consulta?',
    a: 'A consulta é individualizada e focada em entender suas queixas, objetivos e características faciais para criar um plano personalizado.',
  },
  {
    q: 'Os produtos são seguros?',
    a: 'O Dr. Luís trabalha com produtos regularizados e protocolos atualizados, e explica na consulta exatamente o que será usado no seu caso.',
  },
  {
    q: 'Quanto tempo dura o resultado?',
    a: 'Varia conforme o procedimento, sua pele e seus hábitos. Isso é detalhado na consulta, sem promessa genérica.',
  },
  {
    q: 'Quanto custa?',
    a: 'O investimento é definido depois da consulta, porque o plano é individual. Sem pacote de prateleira.',
  },
]

export const availabilityOptions = [
  { value: 'sim', label: 'Sim, tenho', phrase: 'tenho disponibilidade nas próximas semanas' },
  { value: 'horario', label: 'Depende do horário', phrase: 'depende do horário' },
  { value: 'proximo-mes', label: 'Só no próximo mês', phrase: 'consigo ir só no próximo mês' },
] as const

export const UNSURE_OPTION = 'Ainda não sei'
