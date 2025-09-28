// Questionário do Módulo 12 - Mestre do ECG
// Onda T e Intervalo QT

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

export const questionarioModulo12ECG: Questao[] = [
  {
    id: 1,
    pergunta: "Qual é a principal diferença entre alterações primárias e secundárias da repolarização ventricular?",
    alternativas: {
      A: "As primárias surgem por alterações da despolarização ventricular.",
      B: "As secundárias surgem por alterações diretas da repolarização ventricular.",
      C: "As primárias apresentam ondas T geralmente simétricas, enquanto as secundárias apresentam ondas T tipicamente assimétricas.",
      D: "As secundárias estão sempre associadas a canalopatias e distúrbios metabólicos."
    },
    respostaCorreta: "C",
    comentario: "As alterações primárias decorrem de distúrbios diretos na repolarização (isquemia, canalopatias, eletrólitos), com ondas T geralmente simétricas. Já as secundárias são consequência de alterações da despolarização (bloqueios, sobrecarga, pré-excitação), produzindo ondas T tipicamente assimétricas e discordantes em relação ao QRS."
  },
  {
    id: 2,
    pergunta: "Em relação às alterações da onda T, qual das alternativas está correta?",
    alternativas: {
      A: "A onda T negativa primária ocorre em bloqueios de ramo, sobrecarga ventricular e pré-excitação.",
      B: "A onda T negativa secundária é típica da isquemia miocárdica e costuma ser simétrica e profunda.",
      C: "O padrão de Wellens é um exemplo clássico de onda T negativa pós-isquêmica, geralmente em V2-V3, podendo ser bifásica (plus-minus).",
      D: "O termo “isquemia subepicárdica” é adequado para descrever a gênese da onda T negativa."
    },
    respostaCorreta: "C",
    comentario: "A onda T negativa primária reflete alteração direta da repolarização (isquemia, reperfusão, pericardite, canalopatias, distúrbios eletrolíticos), enquanto a secundária decorre de alteração da despolarização (bloqueios, sobrecargas, pré-excitação). O padrão de Wellens é o exemplo clássico de onda T negativa pós-isquêmica em V2-V3, podendo apresentar morfologia bifásica (plus-minus). O termo “isquemia subepicárdica” é incorreto e não deve ser utilizado"
  },
  {
    id: 3,
    pergunta: "Qual a principal diferença entre a onda T hiperaguda da isquemia e a onda T da hipercalemia?",
    alternativas: {
      A: "A T hiperaguda é estreita e pontiaguda, enquanto a T da hipercalemia é larga e simétrica.",
      B: "A T hiperaguda é ampla e simétrica, enquanto a T da hipercalemia é estreita e pontiaguda.",
      C: "Ambas são amplas e simétricas, mas a da hipercalemia é sempre acompanhada de prolongamento do QT.",
      D: "Ambas apresentam a mesma morfologia, sendo indistinguíveis no ECG."
    },
    respostaCorreta: "B",
    comentario: "A onda T hiperaguda no contexto de isquemia é ampla, simétrica e de base larga, enquanto a onda T da hipercalemia é estreita, pontiaguda (“em tenda”) e frequentemente acompanhada de encurtamento do intervalo QT."
  },
  {
    id: 4,
    pergunta: "São causas de intervalo QT longo, exceto:",
    alternativas: {
      A: "Mutação no gene KCNQ1 com perda de função do canais de potássio.",
      B: "Uso de antiarrítmicos classe III.",
      C: "Hipocalemia.",
      D: "Hipercalcemia."
    },
    respostaCorreta: "D",
    comentario: "A hipocalemia, drogas como antiarrítmicos e síndromes congênitas estão entre as principais causas de QT longo. A hipercalcemia, ao contrário, pode encurtar o intervalo QT."
  },
  {
    id: 5,
    pergunta: "São causas de onda T negativa, exceto:",
    alternativas: {
      A: "Miocardiopatia hipertrófica apical.",
      B: "Miopericardite.",
      C: "Síndrome de Takotsubo.",
      D: "Isquemia aguda em curso."
    },
    respostaCorreta: "D",
    comentario: "A onda T negativa não indica isquemia aguda em curso. Ela geralmente reflete alteração pós-isquêmica (reperfusão ou infarto antigo), ou decorre de condições como miocardiopatia hipertrófica apical, Takotsubo, pericardite, distúrbios eletrolíticos, entre outras."
  },
  {
    id: 6,
    pergunta: "Como se comporta o intervalo QT em relação à frequência cardíaca?",
    alternativas: {
      A: "O QT encurta durante a bradicardia e alonga durante a taquicardia.",
      B: "O QT não sofre influência significativa da frequência cardíaca.",
      C: "O QT encurta durante a taquicardia e alonga durante a bradicardia.",
      D: "O QT permanece constante, mas a onda T se altera conforme a FC."
    },
    respostaCorreta: "C",
    comentario: "O intervalo QT é inversamente proporcional à frequência cardíaca: encurta na taquicardia e se prolonga na bradicardia. Por isso, é necessária a correção (QTc) para padronização."
  },
  {
    id: 7,
    pergunta: "Qual é o limite superior de normalidade do intervalo QTc em adultos, de acordo com a fórmula de Bazett?",
    alternativas: {
      A: "440 ms em homens e 460 ms em mulheres.",
      B: "450 ms em homens e 470 ms em mulheres.",
      C: "460 ms em homens e 480 ms em mulheres.",
      D: "470 ms em homens e 490 ms em mulheres."
    },
    respostaCorreta: "B",
    comentario: "Considera-se QTc normal até 450 ms nos homens e até 470 ms nas mulheres. Valores acima desses limites sugerem QT longo, associado a maior risco arrítmico."
  },
  {
    id: 8,
    pergunta: "O intervalo QT longo predispõe principalmente a qual arritmia ventricular?",
    alternativas: {
      A: "Taquicardia ventricular monomórfica sustentada.",
      B: "Torsades de Pointes.",
      C: "Taquicardia supraventricular paroxística.",
      D: "Fibrilação atrial."
    },
    respostaCorreta: "B",
    comentario: "O QT longo, congênito ou adquirido, aumenta o risco de pós-potenciais precoces e desencadeia Torsades de Pointes, uma taquicardia ventricular polimórfica potencialmente fatal."
  },
  {
    id: 9,
    pergunta: "Sobre o intervalo QT, assinale a alternativa correta.",
    alternativas: {
      A: "O intervalo QT representa a repolarização ventricular.",
      B: "Quando não há onda Q não é possível medir o intervalo QT.",
      C: "O prolongamento do intervalo QT pode predispor à Torsades de Pointes.",
      D: "A onda U deve ser incluída obrigatoriamente na medida do intervalo QT."
    },
    respostaCorreta: "C",
    comentario: "O intervalo QT representa a despolarização e repolarização ventriculares, sendo medido do início do QRS até o final da onda T. Seu prolongamento aumenta o risco de Torsades de Pointes e outras arritmias malignas. A onda U não deve ser incluída na medida."
  },
  {
    id: 10,
    pergunta: "Sobre as formas de correção do intervalo QT em relação à FC, qual das alternativas está correta?",
    alternativas: {
      A: "A fórmula de Bazett é a mais precisa em todas as faixas de FC.",
      B: "A fórmula de Fridericia é preferível em bradicardias, enquanto a de Bazett tende a superestimar o QT em taquicardias.",
      C: "As fórmulas lineares (Framingham, Hodges, Rautaharju) não são confiáveis como as fórmulas logarítmicas",
      D: "O QTc não precisa ser calculado quando o QT está limítrofe."
    },
    respostaCorreta: "B",
    comentario: "A fórmula de Bazett é a mais usada, mas tende a superestimar o QT em altas FC e subestimar em baixas FC. A fórmula de Fridericia é mais confiável em bradicardias. Fórmulas lineares como Framingham, Hodges e Rautaharju também são aplicáveis na prática clínica."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo12ECG.length);
  return questionarioModulo12ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo12ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo12ECG.length));
}
