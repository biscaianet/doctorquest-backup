// Questionário do Módulo 14 - Mestre do ECG
// Taquicardias de QRS Estreito e Largo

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

export const questionarioModulo14ECG: Questao[] = [
  {
    id: 1,
    pergunta: "São consideradas taquicardias supraventriculares (TSVs) de ritmo irregular, exceto:",
    alternativas: {
      A: "Fibrilação atrial.",
      B: "Flutter atrial com bloqueio AV variável.",
      C: "Taquicardia atrial multifocal.",
      D: "Taquicardia por reentrada nodal."
    },
    respostaCorreta: "D",
    comentario: "A TRN típica é uma TSV regular, caracterizada por intervalos RR constantes e RP curto (< 70 ms). Já FA, FLA com bloqueio variável e TAM são arritmias irregulares."
  },
  {
    id: 2,
    pergunta: "Em relação aos intervalos RP e PR nas TSVs, assinale a correta:",
    alternativas: {
      A: "Nas TSVs de RP curto, a onda P pode estar embutida no QRS ou logo após este.",
      B: "Nas TSVs de RP longo, o RP é menor que o PR.",
      C: "TRN típica apresenta RP longo.",
      D: "A TRAV ortodrômica nunca apresenta RP curto."
    },
    respostaCorreta: "A",
    comentario: "As TSVs podem ser classificadas em RP curto ou longo. A TRN típica é exemplo clássico de RP curto (< 70 ms), enquanto a TRAV ortodrômica costuma apresentar RP > 70 ms. Nas RP longas, TA e TRN atípica são diagnósticos possíveis."
  },
  {
    id: 3,
    pergunta: "Sobre a fibrilação atrial (FA), assinale a alternativa correta:",
    alternativas: {
      A: "É caracterizada por ondas F regulares e idênticas.",
      B: "É uma arritmia com atividade atrial desorganizada e intervalos RR irregulares.",
      C: "Pode apresenta resposta ventricular fixa em 2:1.",
      D: "Não aumenta risco de eventos embólicos."
    },
    respostaCorreta: "B",
    comentario: "A FA é definida por ausência de ondas P, atividade atrial desorganizada (ondas f) e intervalos RR irregularmente irregulares. Está associada a alto risco de tromboembolismo, sendo a arritmia sustentada mais comum na prática clínica."
  },
  {
    id: 4,
    pergunta: "Sobre o flutter atrial (FLA), é correto afirmar:",
    alternativas: {
      A: "Apresenta frequência atrial entre 240 e 330 bpm, geralmente com ondas F em “dente de serra”.",
      B: "É sempre regular.",
      C: "Nunca se confunde com fibrilação atrial.",
      D: "Não apresenta risco de tromboembolismo."
    },
    respostaCorreta: "A",
    comentario: "O FLA é uma macroreentrada atrial, geralmente dependente do istmo cavotricuspídeo, com ondas F em “dente de serra” e frequência atrial em torno de 300 bpm. Pode ser regular (condução fixa) ou irregular (bloqueio variável), e também aumenta o risco de tromboembolismo."
  },
  {
    id: 5,
    pergunta: "Sobre TRN e TRAV, assinale a alternativa correta:",
    alternativas: {
      A: "A TRN típica apresenta RP longo.",
      B: "A TRAV antidrômica geralmente é indistinguível da TV no ECG.",
      C: "A TRN não depende de dupla via nodal.",
      D: "A TRAV ortodrômica sempre apresenta QRS largo."
    },
    respostaCorreta: "B",
    comentario: "Na TRN típica o RP é curto (< 70 ms) e depende da presença de dupla via nodal. A TRAV ortodrômica cursa com QRS estreito, enquanto a antidrômica apresenta QRS largo e pode simular uma TV."
  },
  {
    id: 6,
    pergunta: "Qual a definição de taquicardia de QRS estreito e largo no ECG?",
    alternativas: {
      A: "FC >90 bpm; QRS estreito < 100 ms; QRS largo ≥ 120 ms.",
      B: "FC > 130 bpm; QRS estreito ≤ 120 ms; QRS largo > 120 ms.",
      C: "FC > 100 bpm; QRS estreito < 120 ms; QRS largo > 120 ms.",
      D: "FC > 90 bpm; QRS estreito < 100 ms; QRS largo > 100 ms."
    },
    respostaCorreta: "C",
    comentario: "Taquicardias de QRS estreito (< 120 ms) sugerem origem supraventricular com condução normal. Já QRS largo (> 120 ms) pode representar TV, TSV com aberrância ou condução por via acessória."
  },
  {
    id: 7,
    pergunta: "Sobre os critérios eletrocardiográficos sugestivos de TV, EXCETO:",
    alternativas: {
      A: "O R em aVR.",
      B: "Ausência de complexos RS em todas as precordiais.",
      C: "Intervalo RS < 100 ms em alguma precordial.",
      D: "Tempo de pico da onda R em D2 > 50 ms"
    },
    respostaCorreta: "D",
    comentario: "O intervalo RS aumentado (> 100 ms) sugere TV pelo algoritmo de Brugada."
  },
  {
    id: 8,
    pergunta: "Qual dos princípios básicos diferencia TV de TSV-A?",
    alternativas: {
      A: "Na TV, a ativação ventricular inicial é rápida e curta.",
      B: "Na TV, a ativação inicial é lenta, célula a célula, fora do sistema His-Purkinje.",
      C: "Na TSV-A, a ativação inicial é mais lenta que a médio-terminal.",
      D: "O eixo da TSV-A é frequentemente desviado para o quadrante superior direito."
    },
    respostaCorreta: "B",
    comentario: "Na TV, a ativação inicial é lenta por ocorrer fora do sistema de condução especializado, resultando em critérios como RS > 100 ms ou Vi/Vt ≤ 1. Já a TSV-A usa o sistema His-Purkinje, com início rápido e médio-final alargado."
  },
  {
    id: 9,
    pergunta: "Sobre dissociação AV durante taquicardia de QRS largo, é correto afirmar:",
    alternativas: {
      A: "É altamente sensível, mas pouco específico para TV.",
      B: "É altamente específico, mas pouco sensível para TV.",
      C: "Quando presente, descarta TV.",
      D: "Indica sempre condução retrógrada intacta."
    },
    respostaCorreta: "B",
    comentario: "A dissociação AV tem especificidade próxima a 100% para TV, mas baixa sensibilidade, já que pode estar ausente em até 50% das TVs com condução retrógrada VA."
  },
  {
    id: 10,
    pergunta: "Sobre os algoritmos diagnósticos de TV, assinale a correta:",
    alternativas: {
      A: "O algoritmo de Brugada utiliza apenas a derivação aVR.",
      B: "O algoritmo de Vereckei usa quatro etapas baseadas em aVR.",
      C: "O critério de Pava avalia a ausência de RS em todas as precordiais.",
      D: "Os critérios morfológicos estão presentes no algoritmo de Vereckei."
    },
    respostaCorreta: "B",
    comentario: "O algoritmo de Brugada utiliza quatro etapas sequenciais envolvendo várias derivações; o de Vereckei-aVR é baseado exclusivamente na derivação aVR."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo14ECG.length);
  return questionarioModulo14ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo14ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo14ECG.length));
}
