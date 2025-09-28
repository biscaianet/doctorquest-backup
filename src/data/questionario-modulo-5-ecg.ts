// Questionário do Módulo 5 - Mestre do ECG
// Complexo QRS e Eixo Elétrico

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

export const questionarioModulo5ECG: Questao[] = [
  {
    id: 1,
    pergunta: "Qual é o intervalo considerado normal para o eixo elétrico do QRS no plano frontal?",
    alternativas: {
      A: "Entre -90° e -30°",
      B: "Entre -30° e +90°",
      C: "Entre +90° e +180°",
      D: "Entre 0° e +90°"
    },
    respostaCorreta: "B",
    comentario: "O eixo elétrico normal do QRS no plano frontal está situado entre -30° e +90°. Valores fora desse intervalo indicam desvios para esquerda, direita ou extremos."
  },
  {
    id: 2,
    pergunta: "Um eixo elétrico do QRS localizado em -45° no plano frontal se encontra em qual quadrante?",
    alternativas: {
      A: "Inferior esquerdo",
      B: "Superior esquerdo",
      C: "Inferior direito",
      D: "Superior direito"
    },
    respostaCorreta: "B",
    comentario: "Eixos entre 0° e -90° encontram-se no quadrante superior esquerdo. Logo, -45° está dentro desse intervalo."
  },
  {
    id: 3,
    pergunta: "Um eixo elétrico do QRS localizado em +115° no plano frontal se encontra em qual quadrante?",
    alternativas: {
      A: "Inferior esquerdo",
      B: "Superior esquerdo",
      C: "Inferior direito",
      D: "Superior direito"
    },
    respostaCorreta: "C",
    comentario: "Eixos entre +90° e +180° correspondem ao quadrante inferior direito. Logo, +115° está dentro desse intervalo."
  },
  {
    id: 4,
    pergunta: "Sobre o sistema de eixos utilizado na análise eletrocardiográfica, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O sistema de eixos hexaxial divide o plano frontal em 12 setores de 30° cada, baseados nas derivações dos membros.",
      B: "O polo positivo da derivação D1 está situado em 0°, com ângulos negativos acima e positivos abaixo desse eixo.",
      C: "O sistema de eixos é utilizado apenas para calcular o vetor do QRS, não servindo para análise das ondas P e T.",
      D: "Em adultos, quando D1 e D2 são positivos, o eixo elétrico do QRS é considerado normal."
    },
    respostaCorreta: "C",
    comentario: "O sistema de eixos pode ser usado para determinar não só o vetor do QRS, mas também os eixos das ondas P e T. Por isso, a alternativa C é incorreta."
  },
  {
    id: 5,
    pergunta: "Quais são as derivações habitualmente utilizadas para análise rápida do eixo elétrico do QRS no ECG?",
    alternativas: {
      A: "D2 e aVR",
      B: "D1 e aVF",
      C: "aVF e V1",
      D: "D1 e D2"
    },
    respostaCorreta: "D",
    comentario: "Uma forma prática de avaliar rapidamente o eixo elétrico é observar se D1 e D2 apresentam complexos QRS positivos. Quando isso ocorre, o eixo geralmente está dentro da faixa de normalidade."
  },
  {
    id: 6,
    pergunta: "Em relação aos desvios do eixo elétrico do QRS no plano frontal, assinale a alternativa correta:",
    alternativas: {
      A: "O desvio do eixo para a esquerda é definido quando o QRS se encontra entre 0° e +90°.",
      B: "O desvio do eixo para a direita é caracterizado por ângulos entre -30° e -90°.",
      C: "O desvio extremo do eixo ocorre quando o QRS está entre -90° e +180°.",
      D: "O eixo elétrico normal varia entre -90° e 0°."
    },
    respostaCorreta: "C",
    comentario: "O eixo elétrico normal situa-se entre -30° e +90°. O desvio para a esquerda ocorre entre -30° e -90°, enquanto o desvio para a direita está entre +90° e +180°. Já o desvio extremo é definido quando o eixo está entre -90° e +180°."
  },
  {
    id: 7,
    pergunta: "Se D1 é positivo e D2 é negativo, o eixo elétrico do QRS está:",
    alternativas: {
      A: "Desviado para a direita",
      B: "Desviado para a esquerda",
      C: "Normal",
      D: "Indeterminado"
    },
    respostaCorreta: "B",
    comentario: "Quando D1 é positivo e D2 negativo, o eixo está fora da faixa de normalidade, caracterizando desvio para a esquerda."
  },
  {
    id: 8,
    pergunta: "Se D1 é negativo e D2 é positivo, o eixo elétrico do QRS está:",
    alternativas: {
      A: "Desviado para a direita",
      B: "Desviado para a esquerda",
      C: "Normal",
      D: "Indeterminado"
    },
    respostaCorreta: "A",
    comentario: "D1 negativo e D2 positivo indicam que o vetor do QRS está direcionado à direita, configurando desvio de eixo para a direita."
  },
  {
    id: 9,
    pergunta: "São critérios eletrocardiográficos diagnósticos de BDAS:",
    alternativas: {
      A: "Eixo elétrico do QRS para esquerda, S de D3 > S de D2, tempo de ativação ventricular de aVL > 40 ms.",
      B: "Eixo elétrico do QRS além de -45°, morfologia rS na parede inferior, S de D3 > S de D2.",
      C: "Progressão lenta de R de V1 a V3, Eixo elétrico do QRS além de -45°, S de D2 > S de D3.",
      D: "Eixo elétrico do QRS além de -30°, S de D3 > S de D2, tempo de ativação ventricular de aVL > 45 ms."
    },
    respostaCorreta: "A",
    comentario: "O BDAS é caracterizado por desvio do eixo do QRS além de ≤ -45°, morfologia rS na parede inferior com S de D3 maior que S de D2, morfologia rS em D1 e aVL e tempo de ativação ventricular em aVL > 45 ms."
  },
  {
    id: 10,
    pergunta: "São critérios eletrocardiográficos diagnósticos de BDPI:",
    alternativas: {
      A: "R de D3 > R de D2, tempo de ativação ventricular de aVF > 45 ms, eixo elétrico além de +90°.",
      B: "R de D2 > R de D3, progressão lenta de R de V1 a V3, eixo elétrico além de +90°.",
      C: "Eixo elétrico além de +110°, R alto em V1 e V2, R de D3 > R de D2.",
      D: "Progressão lenta de R de V1 a V3, R de D2 > R de D3, eixo elétrico > +110°."
    },
    respostaCorreta: "A",
    comentario: "O BDPI é definido por desvio do eixo do QRS para a direita (> +90°), morfologia qR na parede inferior com R de D3 maior que R de D2, morfologia rS em D 1 e aVL e tempo de ativação ventricular em aVF > 45 ms."
  },
  {
    id: 11,
    pergunta: "Sobre os bloqueios divisionais, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O bloqueio divisional posteroinferior (BDPI) é raro, com prevalência inferior a 0,1% entre os distúrbios de condução intraventriculares, e geralmente aparece associado ao BRD.",
      B: "O fascículo posteroinferior possui dupla irrigação sanguínea (descentende anterior e coronária direita), é mais curto e largo, o que o torna menos vulnerável a lesões isoladas.",
      C: "O bloqueio divisional anterossuperior (BDAS) tem prevalência entre 0,9 e 1,4% na população geral e pode ser considerado um achado incidental, sem impacto clínico em pacientes sem cardiopatia estrutural.",
      D: "O fascículo anterossuperior (BDAS) é irrigado exclusivamente pela artéria coronária direita, sem contribuição da artéria descendente anterior, o que explica sua maior vulnerabilidade."
    },
    respostaCorreta: "D",
    comentario: "O fascículo anterossuperior não é irrigado exclusivamente pela coronária direita. Sua principal irrigação vem dos ramos septais da artéria descendente anterior, podendo, em alguns casos, receber suprimento adicional da artéria do nó AV. Essa irrigação explica por que o BDAS é comum no infarto agudo da parede anterior proximal. Já o BDPI é raro devido à anatomia mais robusta e à dupla irrigação."
  },
  {
    id: 12,
    pergunta: "São causas de desvio de eixo para a direita, exceto:",
    alternativas: {
      A: "Coração com eixo verticalizado.",
      B: "Sobrecarga ventricular direita.",
      C: "Bloqueio divisional posteroinferior.",
      D: "Bloqueio de ramo direito."
    },
    respostaCorreta: "D",
    comentario: "O desvio de eixo para a direita pode ocorrer em situações como eixo verticalizado fisiológico, sobrecarga ventricular direita, bloqueio divisional posteroinferior e troca de eletrodos dos membros."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo5ECG.length);
  return questionarioModulo5ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo5ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo5ECG.length));
}
