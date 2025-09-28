// Questionário do Módulo 18 - Mestre do ECG
// Canalopatias e Cardiomiopatias

export interface Questao {
  id: number;
  pergunta: string;
  alternativas: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  respostaCorreta: 'A' | 'B' | 'C' | 'D';
  comentario: string;
  imagem?: string;
}

export const questionarioModulo18ECG: Questao[] = [
  {
    id: 1,
    pergunta: "Quais são as alterações eletrocardiográficas mais frequentes na cardiomiopatia chagásica crônica?",
    alternativas: {
      A: "Bloqueio de ramo direito, extrassístoles ventriculares, baixa voltagem do QRS e graus variados de bloqueio AV.",
      B: "Intervalo QT longo, alternância da onda T e inversão de T em precordiais direitas.",
      C: "Apenas bloqueio de ramo esquerdo e taquicardia supraventricular.",
      D: "Ondas delta e encurtamento do intervalo PR."
    },
    respostaCorreta: "A",
    comentario: "Na cardiomiopatia chagásica crônica, os achados mais comuns incluem graus variados de bloqueio AV, BRD (muitas vezes associado a BDAS), extrassístoles ventriculares, baixa voltagem no plano frontal e áreas eletricamente inativas."
  },
  {
    id: 2,
    pergunta: "Sobre a onda épsilon na cardiomiopatia arritmogênica, é correto afirmar:",
    alternativas: {
      A: "Está presente em até 80% dos pacientes e é melhor visualizada em derivações inferiores.",
      B: "Representa a despolarização tardia de miócitos doentes no ventrículo direito, sendo melhor vista nas precordiais direitas.",
      C: "É um achado inespecífico, sem relação diagnóstica.",
      D: "Está sempre associada ao bloqueio de ramo esquerdo."
    },
    respostaCorreta: "B",
    comentario: "A onda épsilon representa pós-excitação de células doentes da região subtricuspídea do VD, é melhor identificada em V1–V3 e está presente em 10% a 35% dos casos de cardiomiopatia arritmogênica."
  },
  {
    id: 3,
    pergunta: "Qual é a alteração eletrocardiográfica clássica da cardiomiopatia hipertrófica?",
    alternativas: {
      A: "Onda delta e PR curto.",
      B: "Onda Q profunda e estreita em adaga, especialmente em derivações inferolaterais.",
      C: "Onda épsilon em V1–V3.",
      D: "Supradesnivelamento difuso do segmento ST."
    },
    respostaCorreta: "B",
    comentario: "Na cardiomiopatia hipertrófica, um achado clássico é a onda Q em adaga — profunda, estreita e presente em derivações inferolaterais. Além disso, podem ocorrer sinais de sobrecarga ventricular esquerda e alterações secundárias da repolarização."
  },
  {
    id: 4,
    pergunta: "Qual das alternativas corresponde a uma canalopatia?",
    alternativas: {
      A: "Cardiomiopatia chagásica.",
      B: "Cardiomiopatia hipertrófica.",
      C: "Síndrome de Brugada.",
      D: "Miocardite."
    },
    respostaCorreta: "C",
    comentario: "As canalopatias são doenças hereditárias causadas por mutações em genes que codificam canais iônicos, predispondo a arritmias malignas. Exemplos incluem síndrome de Brugada, síndrome do QT longo, síndrome do QT curto e taquicardia ventricular catecolaminérgica."
  },
  {
    id: 5,
    pergunta: "Sobre a síndrome do QT longo congênito, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O tipo 1 costuma ser desencadeado pelo exercício, especialmente natação.",
      B: "O tipo 2 costuma ser desencadeado por estresse emocional ou estímulos auditivos súbitos.",
      C: "O tipo 3 costuma ser desencadeado durante o sono ou repouso.",
      D: "Todos os tipos apresentam baixo risco de eventos arrítmicos."
    },
    respostaCorreta: "D",
    comentario: "Os subtipos da síndrome do QT longo têm desencadeantes típicos: tipo 1 – exercício (sobretudo natação), tipo 2 – estresse emocional ou estímulos auditivos, e tipo 3 – sono/repouso. Todos apresentam risco de síncope, arritmias ventriculares malignas (como Torsades de Pointes) e morte súbita."
  },
  {
    id: 6,
    pergunta: "Qual é o achado eletrocardiográfico típico da síndrome de Brugada tipo 1?",
    alternativas: {
      A: "Onda T negativa difusa em derivações inferiores.",
      B: "Elevação do segmento ST ≥ 2 mm em V1–V3 em forma de cúpula, seguida de onda T negativa.",
      C: "Padrão rSr’ em V1-V2 com QRS < 120 ms.",
      D: "Onda Q profunda em D1 e aVL."
    },
    respostaCorreta: "B",
    comentario: "A síndrome de Brugada tipo 1 é diagnosticada pela elevação em cúpula do ST ≥ 2 mm em V1–V3, seguida de onda T negativa, ocorrendo espontaneamente ou após teste provocativo."
  },
  {
    id: 7,
    pergunta: "São causas de padrão rSr’ em V1 e V2, EXCETO:",
    alternativas: {
      A: "Pectus excavatum.",
      B: "Padrão de Brugada tipo 2.",
      C: "Síndrome de Toktsubo.",
      D: "Posição alta dos eletrodos de V1 e V2."
    },
    respostaCorreta: "C",
    comentario: "A síndrome de Takotsubo não causa padrão rSr’ em V1–V2 porque esse achado decorre de atraso na condução do ventrículo direito, típico de bloqueio de ramo direito incompleto ou variantes da normalidade. No Takotsubo, as alterações eletrocardiográficas refletem disfunção transitória do ventrículo esquerdo, manifestando-se principalmente como supradesnivelamento de ST, inversão profunda de ondas T e prolongamento do QTc, sem envolvimento primário da condução do VD."
  },
  {
    id: 8,
    pergunta: "Na cardiomiopatia arritmogênica do ventrículo direito, qual é o achado eletrocardiográfico clássico?",
    alternativas: {
      A: "Onda Épsilon em V1–V3.",
      B: "Onda Q em adaga.",
      C: "QT curto.",
      D: "Supra de ST difuso."
    },
    respostaCorreta: "A",
    comentario: "A onda Épsilon em V1–V3, acompanhada frequentemente de onda T negativa nas precordiais direitas, é um achado clássico e altamente sugestivo de cardiomiopatia arritmogênica do VD."
  },
  {
    id: 9,
    pergunta: "Sobre as alterações eletrocardiográficas do coração de atleta, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "A bradicardia sinusal é frequente e geralmente fisiológica em indivíduos treinados.",
      B: "O aumento de voltagem ventricular isolado, como o critério de Sokolow-Lyon, pode ocorrer sem significar cardiomiopatia.",
      C: "O bloqueio AV de 1º grau e o bloqueio de ramo direito incompleto podem ser encontrados em atletas assintomáticos.",
      D: "A presença de ondas Q profundas em adaga em derivações inferolaterais é um achado típico e benigno no coração de atleta."
    },
    respostaCorreta: "D",
    comentario: "Ondas Q em adaga em derivações inferolaterais são achado clássico da cardiomiopatia hipertrófica, e não do coração de atleta. No atleta, alterações comuns incluem bradicardia sinusal, bloqueios AV de baixo grau, bloqueio de ramo direito incompleto e critérios de voltagem isolados para sobrecarga ventricular."
  },
  {
    id: 10,
    pergunta: "Sobre a repolarização precoce, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "É caracterizadO por elevação do ponto J ≥ 1 mm em duas ou mais derivações contíguas, com entalhe (notch) ou escavação (slur) na porção terminal do QRS.",
      B: "É mais frequentemente observada em jovens, atletas e indivíduos afrodescendentes.",
      C: "Sempre indica doença cardíaca estrutural subjacente e risco elevado de morte súbita.",
      D: "Pode se apresentar com ondas T altas e assimétricas, associadas ao padrão de elevação do ponto J."
    },
    respostaCorreta: "C",
    comentario: "A repolarização precoce é geralmente um achado benigno, comum em jovens e atletas. Apenas em alguns contextos específicos — como em casos de síncope ou história familiar de morte súbita — pode assumir significado patológico, mas não implica obrigatoriamente doença estrutural cardíaca."
  }
];

// Função utilitária para embaralhar alternativas (opcional)
export function embaralharAlternativas(questao: Questao): Questao {
  const alternativas = Object.entries(questao.alternativas);
  const embaralhadas = alternativas.sort(() => Math.random() - 0.5);

  const novasAlternativas: any = {};
  const letras = ['A', 'B', 'C', 'D'];
  let novaRespostaCorreta = '';

  embaralhadas.forEach(([letra, texto], index) => {
    novasAlternativas[letras[index]] = texto;
    if (letra === questao.respostaCorreta) {
      novaRespostaCorreta = letras[index];
    }
  });

  return {
    ...questao,
    alternativas: novasAlternativas,
    respostaCorreta: novaRespostaCorreta as 'A' | 'B' | 'C' | 'D'
  };
}

// Função para obter uma questão aleatória
export function obterQuestaoAleatoria(): Questao {
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo18ECG.length);
  return questionarioModulo18ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo18ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo18ECG.length));
}
