// Questionário do Módulo 13 - Mestre do ECG
// Extrassístoles e Bradiarritmias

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

export const questionarioModulo13ECG: Questao[] = [
  {
    id: 1,
    pergunta: "Quais são os critérios eletrocardiográficos clássicos de uma extrassístole supraventricular?",
    alternativas: {
      A: "QRS largo e bizarro, com pausa compensatória completa.",
      B: "Presença de onda P ectópica prematura, morfologia de QRS semelhante ao basal e pausa compensatória incompleta.",
      C: "Complexo QRS sempre aberrante, sem onda P.",
      D: "Pausa compensatória completa, seguida de QRS alargado."
    },
    respostaCorreta: "B",
    comentario: "As extrassístoles supraventriculares apresentam onda P ectópica precoce (morfologia diferente da sinusal), QRS geralmente estreito e semelhante ao basal, podendo haver aberrância, e pausa compensatória incompleta."
  },
  {
    id: 2,
    pergunta: "Quais são as características eletrocardiográficas de uma extrassístole ventricular?",
    alternativas: {
      A: "Onda P ectópica precedendo QRS estreito.",
      B: "QRS largo e precoce, com morfologia distinta do ritmo basal, geralmente seguido de pausa compensatória completa.",
      C: "QRS semelhante ao basal, mas acompanhado de onda P retrógrada.",
      D: "QRS estreito, com pausa compensatória incompleta."
    },
    respostaCorreta: "B",
    comentario: "A extrassístole ventricular se caracteriza por QRS largo (>120 ms), precoce, com morfologia diferente do ritmo basal, seguido usualmente por pausa compensatória completa."
  },
  {
    id: 3,
    pergunta: "Sobre o fenômeno de Wenckebach, qual alternativa está INCORRETA?",
    alternativas: {
      A: "Há prolongamento progressivo do intervalo PR até ocorrer bloqueio de uma onda P.",
      B: "O intervalo PR após a onda P bloqueada é maior que o intervalo PR prévio.",
      C: "A pausa é menor que o dobro do intervalo PP de base.",
      D: "Ocorrem batimentos agrupados, como 3:2 ou 4:3."
    },
    respostaCorreta: "B",
    comentario: "No Wenckebach típico, o intervalo PR se prolonga progressivamente até uma onda P bloqueada. Após a pausa, o PR reinicia mais curto, e a pausa é sempre menor que o dobro do ciclo basal."
  },
  {
    id: 4,
    pergunta: "Um ECG mostra uma onda P bloqueada. O intervalo PP é regular e o intervalo PR fixo. Qual o diagnóstico?",
    alternativas: {
      A: "BAV de 1º grau.",
      B: "BAV de 2º grau Mobitz I.",
      C: "BAV de 2º grau Mobitz II.",
      D: "BAV de 3º grau."
    },
    respostaCorreta: "C",
    comentario: "No BAV de 2º grau Mobitz II, observa-se ondas P não conduzidas, ou seja, que não produzem um complexo QRS. O intervalo PR das ondas P que conduem são fixos, o que a diferencia do BAV de 2º grau Mobitz I."
  },
  {
    id: 5,
    pergunta: "Assinae a alternativa correta em relação a localização anatômica mais comum dos bloqueios atrioventriculares:",
    alternativas: {
      A: "Mobitz I – geralmente infra-His; Mobitz II – geralmente nodal.",
      B: "Mobitz I – geralmente nodal; Mobitz II – geralmente infra-His.",
      C: "Todos os BAVs se localizam no nó AV.",
      D: "O BAVT sempre se localiza no nó AV."
    },
    respostaCorreta: "B",
    comentario: "O Mobitz I (fenômeno de Wenckebach) ocorre habitualmente no nó AV, de caráter benigno. Já o Mobitz II e os bloqueios mais avançados costumam ser infra-Hisianos, associados a pior prognóstico e necessidade de marcapasso."
  },
  {
    id: 6,
    pergunta: "Qual das alternativas abaixo corresponde a uma causa comum de disfunção do nó sinusal (DNS)?",
    alternativas: {
      A: "Hipotireoidismo e uso de betabloqueadores.",
      B: "Síndrome de Brugada.",
      C: "Hipertireoidismo e uso de diuréticos de alça.",
      D: "Estenose aórtica grave."
    },
    respostaCorreta: "A",
    comentario: "A DNS pode ser causada por fatores intrínsecos (fibrose idiopática, doenças infiltrativas, isquemia) ou extrínsecos (fármacos como betabloqueadores, antagonistas de canais de cálcio, digoxina, além de hipotireoidismo, apneia do sono e tônus vagal excessivo)."
  },
  {
    id: 7,
    pergunta: "É manifestação eletrocardiográfica de disfunção do nó sinusal, exceto:",
    alternativas: {
      A: "Parada sinusal.",
      B: "Incompetência cronotrópica.",
      C: "Dissociação isorrítmica.",
      D: "Bloqueio atrioventricular de 3º grau."
    },
    respostaCorreta: "D",
    comentario: "O BAV de 3º grau representa disfunção de condução AV, não sendo manifestação direta da DNS. As alterações típicas da DNS incluem bradicardia sinusal, paradas, bloqueio sinoatrial, incompetência cronotrópica e síndrome bradi-taqui."
  },
  {
    id: 8,
    pergunta: "Sobre o bloqueio atrioventricular total (BAVT), é correto afirmar:",
    alternativas: {
      A: "Há associação constante entre ondas P e QRS.",
      B: "A frequência ventricular sempre é maior que a frequência atrial.",
      C: "O ritmo de escape pode ser juncional (QRS estreito) ou ventricular (QRS largo).",
      D: "Sempre tem origem nodal e bom prognóstico."
    },
    respostaCorreta: "C",
    comentario: "No BAVT há dissociação AV com frequência atrial maior que a ventricular. O ritmo de escape pode ser juncional, com QRS estreito e melhor prognóstico, ou ventricular, com QRS largo e pior evolução."
  },
  {
    id: 9,
    pergunta: "No bloqueio AV 2:1, qual das seguintes afirmações é correta?",
    alternativas: {
      A: "Sempre pode ser classificado como Mobitz I.",
      B: "Sempre pode ser classificado como Mobitz II.",
      C: "Pode ter origem nodal ou infranodal, não sendo possível classificá-lo apenas como tipo I ou II.",
      D: "Sempre apresenta QRS estreito e melhora com atropina."
    },
    respostaCorreta: "C",
    comentario: "O BAV 2:1 caracteriza-se pela condução de apenas uma onda P a cada duas. Ele pode ter origem nodal (QRS estreito, curso benigno) ou infranodal (QRS largo, pior prognóstico), mas não pode ser classificado estritamente como Mobitz I ou II."
  },
  {
    id: 10,
    pergunta: "A síndrome bradi-taqui está geralmente associada a qual condição?",
    alternativas: {
      A: "Taquiarritmias ventriculares alternando com bloqueios de ramo.",
      B: "Alternância entre taquiarritmias atriais (FA, flutter) e períodos de pausas sinusais prolongadas.",
      C: "Taquicardia supraventricular alternando com fibrilação ventricular.",
      D: "Bradicardia sinusal alternando com extrassístoles ventriculares."
    },
    respostaCorreta: "B",
    comentario: "A síndrome bradi-taqui é uma forma de disfunção do nó sinusal em que há alternância entre taquiarritmias atriais (FA, flutter) e períodos de bradicardia/pausas sinusais, muitas vezes levando à indicação de marcapasso."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo13ECG.length);
  return questionarioModulo13ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo13ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo13ECG.length));
}
