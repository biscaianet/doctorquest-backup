// Questionário do Módulo 15 - Mestre do ECG
// Vias Acessórias e Pré-excitação ventricular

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

export const questionarioModulo15ECG: Questao[] = [
  {
    id: 1,
    pergunta: "São sinais de pré-excitação ventricular no ECG, exceto:",
    alternativas: {
      A: "Intervalo PR < 120 ms.",
      B: "Presença de onda delta.",
      C: "Complexo QRS ≥ 120 ms.",
      D: "Intervalo QT curto."
    },
    respostaCorreta: "D",
    comentario: "A pré-excitação se caracteriza por PR curto, onda delta e QRS alargado. O QT curto não faz parte do quadro."
  },
  {
    id: 2,
    pergunta: "Qual arritmia é a mais frequentemente associada às vias acessórias?",
    alternativas: {
      A: "Taquicardia atrial.",
      B: "Taquicardia por reentrada nodal (TRN).",
      C: "Taquicardia por reentrada atrioventricular (TRAV).",
      D: "Flutter atrial."
    },
    respostaCorreta: "C",
    comentario: "A TRAV ortodrômica é a arritmia mais comum em portadores de vias acessórias, representando cerca de 90% dos casos."
  },
  {
    id: 3,
    pergunta: "Sobre a síndrome de Wolff-Parkinson-White (WPW), assinale a correta:",
    alternativas: {
      A: "É definida pela presença de pré-excitação no ECG, mesmo sem sintomas.",
      B: "Exige a associação de pré-excitação e taquiarritmia sintomática.",
      C: "Está presente em qualquer paciente com via acessória.",
      D: "É sinônimo de pré-excitação oculta."
    },
    respostaCorreta: "B",
    comentario: "A síndrome de WPW é definida pela associação de pré-excitação (onda delta e PR curto) com taquiarritmia sintomática. Quando não há sintomas, fala-se apenas em pré-excitação ventricular."
  },
  {
    id: 4,
    pergunta: "Sobre as manifestações clínicas e eletrocardiográficas das vias acessórias, é correto afirmar:",
    alternativas: {
      A: "Podem ser intermitentes, ocultas, aparentes ou inaparentes.",
      B: "Sempre se manifestam com onda delta fixa.",
      C: "Só apresentam condução anterógrada.",
      D: "Não participam de circuitos de reentrada."
    },
    respostaCorreta: "A",
    comentario: "As vias acessórias podem se manifestar de formas variadas: ocultas (apenas retrógradas), intermitentes (desaparecem em alguns momentos), aparentes e inaparentes."
  },
  {
    id: 5,
    pergunta: "Em relação à localização das vias acessórias, assinale a correta:",
    alternativas: {
      A: "Podem estar em qualquer ponto do anel AV, mas os locais mais comuns são parede livre esquerda e região posterosseptal.",
      B: "Estão restritas à parede lateral direita.",
      C: "São sempre septais anteriores.",
      D: "Não podem ser localizadas pelo ECG."
    },
    respostaCorreta: "A",
    comentario: "As vias acessórias podem ocorrer em diferentes pontos, mas os locais mais frequentes são a parede livre esquerda e a região posterosseptal. O ECG auxilia na localização, especialmente pelo algoritmo EPM."
  },
  {
    id: 6,
    pergunta: "Paciente apresenta onda delta negativa em D1 e aVL, com R > S em V1, além de onda delta positiva em D3. Pela aplicação do algoritmo EPM, qual a provável localização da via?",
    alternativas: {
      A: "Via anterolateral esquerda",
      B: "Via anterosseptal direita",
      C: "Via posterosseptal esquerda",
      D: "Via posterolateral direita"
    },
    respostaCorreta: "A",
    comentario: "O padrão descrito (onda delta negativa em D1 e aVL + R > S em V1) é característico de via anterolateral esquerda."
  },
  {
    id: 7,
    pergunta: "Paciente apresenta QRS negativo em V1, onda delta negativa em D3 e transição precordial até V3. Qual a provável localização da via acessória pelo EPM?",
    alternativas: {
      A: "Via posterosseptal direita",
      B: "Via anterosseptal direita",
      C: "Via lateral esquerda",
      D: "Via posterolateral esquerda"
    },
    respostaCorreta: "A",
    comentario: "A combinação de QRS negativo em V1, onda delta negativa em D3 e transição até V3 é típica de via posterosseptal direita."
  },
  {
    id: 8,
    pergunta: "Paciente com complexo QRS negativo em V1, onda delta negativa em D3 e transição da onda R apenas em V4. Pela aplicação do algoritmo EPM, a via acessória é:",
    alternativas: {
      A: "Posterolateral direita",
      B: "Posterosseptal esquerda",
      C: "Anterosseptal direita",
      D: "Anterolateral esquerda"
    },
    respostaCorreta: "A",
    comentario: "O achado de transição tardia (V4) com delta negativa em D3 corresponde a via posterolateral direita."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo15ECG.length);
  return questionarioModulo15ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo15ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo15ECG.length));
}
