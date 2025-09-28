// Questionário do Módulo 7 - Mestre do ECG
// Complexo QRS e Sobrecargas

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

export const questionarioModulo7ECG: Questao[] = [
  {
    id: 1,
    pergunta: "O critério considerado atualmente como o de melhor acurácia para diagnóstico de SVE é:",
    alternativas: {
      A: "Sokolow-Lyon.",
      B: "Cornell.",
      C: "Gubner-Ungerleider.",
      D: "Peguero-Lo Presti."
    },
    respostaCorreta: "D",
    comentario: "O critério de Peguero-Lo Presti é o mais acurado para o diagnóstico de SVE, superando em desempenho os critérios clássicos como Cornell e Sokolow-Lyon."
  },
  {
    id: 2,
    pergunta: "O critério de Cornell para SVE é definido por:",
    alternativas: {
      A: "R em V5 ou V6 + S em V1 > 35 mm.",
      B: "R em aVL > 11 mm.",
      C: "R em aVL + S em V3 > 28 mm em homens ou > 20 mm em mulheres.",
      D: "R em D1 + S em D3 > 25 mm."
    },
    respostaCorreta: "C",
    comentario: "O critério de Cornell utiliza a soma da onda R em aVL com a onda S em V3, sendo anormal se > 28 mm em homens e > 20 mm em mulheres."
  },
  {
    id: 3,
    pergunta: "O critério de Gubner-Ungerleider para SVE consiste em:",
    alternativas: {
      A: "R em aVL > 11 mm.",
      B: "R em D1 + S em D3 > 25 mm.",
      C: "S em V1 + R em V5 ou V6 > 35 mm.",
      D: "R em V6 + S em V1 > 30 mm."
    },
    respostaCorreta: "B",
    comentario: "O critério de Gubner-Ungerleider (nome correto) define SVE quando a soma da onda R em D1 com a onda S em D3 é maior que 25 mm."
  },
  {
    id: 4,
    pergunta: "Para o diagnóstico de SVE, os critérios clássicos de Sokolow-Lyon e R de aVL consideram, respectivamente:",
    alternativas: {
      A: "> 25 mm e > 10 mm.",
      B: "> 35 mm e > 11 mm.",
      C: "> 40 mm e > 12 mm.",
      D: "> 30 mm e > 9 mm."
    },
    respostaCorreta: "B",
    comentario: "O critério de Sokolow-Lyon é positivo para SVE quando a soma de S em V1 + R em V5 ou V6 é maior que 35 mm, enquanto o critério isolado de R em aVL é positivo quando > 11 mm."
  },
  {
    id: 5,
    pergunta: "Paciente masculino, 52 anos, ECG com S em V1 de 10 mm, R em V5 de 22 mm, R em V6 de 18 mm, R em aVL de 10 mm, S em V2 de 25 mm, S em V3 de 17 mm e S em V4 de 15 mm. O achado é compatível com:",
    alternativas: {
      A: "ECG normal.",
      B: "Sobrecarga ventricular esquerda pelo critério de Skolow-Lyon.",
      C: "Sobrecarga ventricular esquerda pelo critério de Peguero-Lo Presti.",
      D: "Sobrecarga ventricular esquerda pelo critério de R de aVL."
    },
    respostaCorreta: "C",
    comentario: "O critério de Peguero-Lo Presti considera a maior onda S do ECG somada a onda S de V4. Considera-se SVE quando o resultado for > 28 mm em homens ou > 23 mm em mulheres."
  },
  {
    id: 6,
    pergunta: "O critério de Sokolow-Lyon para o diagnóstico de SVE é definido por:",
    alternativas: {
      A: "R em V5 ou V6 + S em V1 > 35 mm.",
      B: "R em aVL + S em V3 > 28 mm em homens ou > 20 mm em mulheres.",
      C: "R em D1 + S em D3 > 25 mm.",
      D: "R em aVL > 11 mm em homens ou > 10 mm em mulheres."
    },
    respostaCorreta: "A",
    comentario: "O critério de Sokolow-Lyon R consistem em onda R em V5 ou V6 + S em V1 > 35 mm."
  },
  {
    id: 7,
    pergunta: "No escore de pontuação de Romhilt-Estes para SVE, assinale a alternativa correta:",
    alternativas: {
      A: "A presença de índice de Morris positivo e padrão strain confirma o diagnóstico de SVE pelo escore.",
      B: "A soma de R em D1 + S em D3 > 25 mm é suficiente para diagnóstico.",
      C: "Apenas critérios de voltagem são considerados.",
      D: "O escore não utiliza alterações secundárias de repolarização."
    },
    respostaCorreta: "A",
    comentario: "O escore de Romhilt-Estes é um sistema de pontos que combina critérios de voltagem, índice de Morris, desvio de eixo e alterações secundárias de repolarização (como o padrão strain)."
  },
  {
    id: 8,
    pergunta: "Em relação ao padrão strain do ventrículo esquerdo e sua importância clínica, assinale a alternativa CORRETA:",
    alternativas: {
      A: "O padrão strain é caracterizado por supradesnivelamento de ST em precordiais esquerdas, seguido de onda T simétrica.",
      B: "O padrão strain é dinâmico e sempre se manifesta com infradesnivelamento de ST e T positiva.",
      C: "O padrão strainé definido pela presenta de infradesnivelamento do segmento ST associado a ondas T negativas e assimétricas.",
      D: "O padrão strain é apenas um achado morfológico no ECG, sem impacto prognóstico na SVE."
    },
    respostaCorreta: "C",
    comentario: "O padrão strain do ventrículo esquerdo corresponde a infradesnivelamento de ST associado a onda T negativa e assimétrica; é um marcador clássico da sobrecarga ventricular esquerda (SVE) e tem grande relevância clínica por estar associado a pior prognóstico, incluindo maior risco de morte por todas as causas e por causas cardiovasculares."
  },
  {
    id: 9,
    pergunta: "São critérios eletrocardiográficos de SVD, exceto:",
    alternativas: {
      A: "Desvio do eixo elétrico do QRS para a direita.",
      B: "Onda R em V1 > 7 mm ou relação R/S > 1.",
      C: "Onda S em V5 ou V6 > 7 mm ou relação R/S < 1.",
      D: "Onda R de V1 + S de V5 ou V6 > 7 mm."
    },
    respostaCorreta: "D",
    comentario: "Os critérios clássicos de SVD incluem desvio de eixo para a direita acima de 110°, R em V1 > 7 mm ou R/S > 1, S profunda em V5 ou V6 > 7 mm, além de alterações secundárias da repolarização (padrão strain) em V1-V3."
  },
  {
    id: 10,
    pergunta: "Em relação às sobrecargas ventriculares no eletrocardiograma, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O critério de Sokolow-Lyon considera positiva a soma de S em V1 com R em V5 ou V6 > 35 mm.",
      B: "O critério de Cornell é positivo quando R em aVL + S em V3 é > 28 mm em homens ou > 20 mm em mulheres.",
      C: "A sobrecarga ventricular direita se associa a desvio do eixo do QRS para a esquerda e strain em derivações precordiais esquerdas.",
      D: "O padrão strain é uma alteração secundária da repolarização, podendo ocorrer tanto na sobrecarga ventricular esquerda quanto na direita."
    },
    respostaCorreta: "C",
    comentario: "A SVD cursa tipicamente com desvio do eixo do QRS para a direita e alterações de repolarização nas precordiais direitas (V1-V3), enquanto a SVE se associa ao strain em precordiais esquerdas."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo7ECG.length);
  return questionarioModulo7ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo7ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo7ECG.length));
}
