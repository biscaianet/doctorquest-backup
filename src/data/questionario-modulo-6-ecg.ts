// Questionário do Módulo 6 - Mestre do ECG
// Complexo QRS e Bloqueios de Ramo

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

export const questionarioModulo6ECG: Questao[] = [
  {
    id: 1,
    pergunta: "São causas de padrão rSr’ em V1, exceto:",
    alternativas: {
      A: "Bloqueio incompleto de ramo direito.",
      B: "Variante da normalidade.",
      C: "Posicionamento alto de V1 e V2.",
      D: "Bloqueio de ramo esquerdo."
    },
    respostaCorreta: "D",
    comentario: "O padrão rSr’ em V1 pode ocorrer no bloqueio incompleto do ramo direito, em variantes da normalidade, no posicionamento alto de V1 e V2, em atletas e no pectus escavatum."
  },
  {
    id: 2,
    pergunta: "Sobre o BRD, assinale a alternativa CORRETA:",
    alternativas: {
      A: "O QRS deve ter duração ≥ 120 ms, com morfologia rsR’ ou rSR’ em V1-V2.",
      B: "O bloqueio de ramo direito desvia obrigatoriamente o eixo do QRS para a direita.",
      C: "A presença de BRD inviabiliza a análise de alterações do segmento ST na suspeita de IAM.",
      D: "O BRD ocorre frequentemente em corações normais e não se associa a mortalidade."
    },
    respostaCorreta: "A",
    comentario: "O diagnóstico de BRD exige QRS ≥ 120 ms, morfologia rsR’, rsR ou qR em V1-V2 e onda S alargada em D1 e V6; não há desvio obrigatório do eixo, e o BRD não interfere no diagnóstico de IAM, embora esteja associado a aumento de mortalidade quando ocorre após infarto."
  },
  {
    id: 3,
    pergunta: "Sobre o BRE, assinale a alternativa CORRETA:",
    alternativas: {
      A: "O QRS é estreito (< 100 ms), com ondas q preservadas em D1, V5 e V6.",
      B: "O diagnóstico exige QRS ≥ 120 ms, ausência de q em D1, V5-V6 e onda R alargada em derivações precordiais esquerdas.",
      C: "O BRE não interfere na análise do segmento ST e no diagnóstico de infarto agudo.",
      D: "O BRE é um achado comum em corações estruturalmente normais e não tem importância prognóstica."
    },
    respostaCorreta: "B",
    comentario: "O BRE cursa com QRS ≥ 120 ms, ausência de ondas q em derivações esquerdas, ondas R alargadas e entalhadas em D1, aVL, V5 e V6. O bloqueio altera secundariamente a repolarização e dificulta o diagnóstico de IAM, além de estar associado a maior mortalidade em portadores de cardiopatia estrutural."
  },
  {
    id: 4,
    pergunta: "Em relação aos bloqueios de ramo, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O bloqueio intraventricular inespecífico é diagnosticado quando há QRS > 110 ms sem critérios de BRD ou BRE.",
      B: "No BRD, o atraso ocorre no ventrículo direito, com onda R’ em V1-V2 e onda S empastada em D1 e V6.",
      C: "No BRE, o atraso ocorre no ventrículo esquerdo, com perda da onda q em derivações laterais e onda R entalhada.",
      D: "O bloqueio intraventricular inespecífico ocorre tipicamente em corações normais, sem associação a doença estrutural ou pior prognóstico."
    },
    respostaCorreta: "D",
    comentario: "O bloqueio intraventricular inespecífico ocorre em pacientes com alterações estruturais (fibrose, necrose, inflamação) e se associa a pior prognóstico, especialmente quando o QRS ≥ 130 ms, aumentando o risco de mortalidade cardiovascular."
  },
  {
    id: 5,
    pergunta: "Sobre o BRE, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O diagnóstico requer QRS ≥ 120 ms e ausência de ondas q em D1, V5 e V6.",
      B: "As ondas R em derivações esquerdas (D1, aVL, V5-V6) são tipicamente largas, entalhadas ou empastadas.",
      C: "O BRE frequentemente ocorre em corações estruturalmente normais e não se associa a impacto prognóstico.",
      D: "A repolarização ventricular no BRE é secundária, com ondas T opostas ao retardo terminal do QRS."
    },
    respostaCorreta: "C",
    comentario: "O BRE raramente ocorre em corações estruturalmente normais, sendo geralmente associado a cardiopatias e, quando presente, pode indicar pior prognóstico, especialmente em pacientes com DAC ou insuficiência cardíaca."
  },
  {
    id: 6,
    pergunta: "Em relação ao bloqueio bifascicular, assinale a alternativa CORRETA:",
    alternativas: {
      A: "O bloqueio bifascicular é um termo que descreve qualquer associação de BRD com bloqueio atrioventricular.",
      B: "As combinações possíveis são: BRD + BDAS, BRD + BDPI e BDAS + BDPI (este último se manifesta como BRE).",
      C: "O consenso da AHA/ACCF/HRS de 2009 recomenda o uso sistemático do termo bloqueio bifascicular, pois é mais preciso do que descrever cada bloqueio isoladamente.",
      D: "O bloqueio bifascicular é sempre uma condição benigna e sem repercussão clínica."
    },
    respostaCorreta: "B",
    comentario: "O bloqueio bifascicular corresponde à combinação de dois bloqueios de fascículos do sistema de condução, geralmente envolvendo o BRD + BDAS, BRD + BDPI ou BDAS + BDPI (que se manifesta como BRE). O termo é questionado em diretrizes modernas, que recomendam descrever cada bloqueio individualmente, pois a nomenclatura pode ser imprecisa."
  },
  {
    id: 7,
    pergunta: "Sobre as associações entre BRD e bloqueios divisionais, assinale a alternativa CORRETA:",
    alternativas: {
      A: "O BRD associado ao BDAS é a forma mais comum de bloqueio combinado, observado em cerca de 1% dos pacientes.",
      B: "O BRD associado ao BDPI é extremamente comum e representa a maioria dos bloqueios combinados.",
      C: "O BRD associado ao BDAS nunca ocorre em pacientes com DAC ou hipertensão arterial.",
      D: "O BRD associado ao BDPI se manifesta com desvio do eixo para a esquerda entre -60° e -120°."
    },
    respostaCorreta: "A",
    comentario: "O BRD + BDAS é a associação mais frequente, com prevalência próxima de 1%, frequentemente associada a DAC, hipertensão arterial, miocardite chagásica e doença de Lev-Lenègre. Já o BRD + BDPI é raro, cursa com desvio de eixo para a direita (100°-135°) e geralmente indica doença extensa do sistema de condução, com maior risco de evolução para bloqueios AV."
  },
  {
    id: 8,
    pergunta: "Em relação ao sistema de condução intraventricular, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O sistema trifascicular é composto pelo ramo direito e pelos fascículos anterossuperior e posteroinferior do ramo esquerdo.",
      B: "O conceito de trifascicularidade foi introduzido por Rosenbaum na publicação “Los Hemibloqueos” em 1968.",
      C: "Estudos anatômicos descreveram um possível terceiro fascículo no ramo esquerdo, chamado fascículo septal ou anteromedial, sugerindo um sistema tetrafascicular.",
      D: "O fascículo septal é universalmente aceito como um quarto fascículo do sistema de condução e já existem critérios eletrocardiográficos validados para o diagnóstico de seu bloqueio."
    },
    respostaCorreta: "D",
    comentario: "O sistema trifascicular clássico inclui o ramo direito, o fascículo anterossuperior e o fascículo posteroinferior do ramo esquerdo. A hipótese de um fascículo septal (anteromedial) deu origem à ideia de sistema tetrafascicular, mas esse conceito é ainda debatido e não há critérios eletrocardiográficos universalmente aceitos para diagnóstico de bloqueio desse fascículo."
  },
  {
    id: 9,
    pergunta: "São formas de apresentação de bloqueio trifascicular, exceto:",
    alternativas: {
      A: "BAV de 3º grau com ritmo de escape com QRS largo e bizarro.",
      B: "Bloqueio de ramo alternante (alternância entre BRD e BRE).",
      C: "BRD fixo com alternância entre BDAS e BDPI.",
      D: "BRD associado ao BDAS e ao BAV de 1º grau."
    },
    respostaCorreta: "D",
    comentario: "O bloqueio trifascicular caracteriza-se pela presença de atraso de condução nos três fascículos do sistema intraventricular, podendo se manifestar como BAV de 3º grau com escape ventricular, bloqueio de ramo alternante ou BRD fixo com alternância entre BDAS e BDPI. A associação BRD + BDAS com BAV de 1º grau não representa um verdadeiro bloqueio trifascicular."
  },
  {
    id: 10,
    pergunta: "Sobre o bloqueio de ramo mascarado, assinale a alternativa CORRETA:",
    alternativas: {
      A: "Caracteriza-se por R proeminente em V1, desvio de eixo para a direita e ondas S profundas em D1 e aVL.",
      B: "Resulta da associação de BRD com BDPI isolado, sem relação com fibrose ou sobrecarga ventricular esquerda.",
      C: "Ocorre em geral em pacientes jovens e sem cardiopatia estrutural significativa.",
      D: "Apresenta onda R proeminente em V1, desvio de eixo para a esquerda e ausência de ondas S em D1 e aVL, mimetizando BRE no plano frontal."
    },
    respostaCorreta: "D",
    comentario: "O bloqueio de ramo mascarado apresenta padrão de BRD em V1 (onda R proeminente), associado a desvio do eixo para a esquerda e ausência ou discreta onda S em D1 e aVL, mimetizando BRE no plano frontal. Surge por combinação de BRD avançado com BDAS, fibrose ou SVE, sendo descrito principalmente em idosos com doença cardíaca estrutural importante."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo6ECG.length);
  return questionarioModulo6ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo6ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo6ECG.length));
}
