// Questionário do Módulo 19 - Mestre do ECG
// Problemas Técnicos e Trocas de Eletrodos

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

export const questionarioModulo19ECG: Questao[] = [
  {
    id: 1,
    pergunta: "No diagnóstico diferencial entre troca de eletrodos dos membros superiores e dextrocardia, qual achado favorece dextrocardia?",
    alternativas: {
      A: "Onda P e QRS negativos em D1, positivos em aVR.",
      B: "Onda R alta em V1 e V2, com redução progressiva da amplitude de V1 a V6.",
      C: "Inversão de D2 e D3.",
      D: "aVR invertendo com aVL."
    },
    respostaCorreta: "B",
    comentario: "Na dextrocardia, além do padrão de inversão em D1/aVR, observa-se R alta em V1-V2 e diminuição de amplitude até V6. Na simples troca de eletrodos, o plano horizontal mantém padrão normal."
  },
  {
    id: 2,
    pergunta: "O posicionamento mais alto de V1 e V2 pode provocar qual alteração?",
    alternativas: {
      A: "Padrão rsR’.",
      B: "Complexos QS.",
      C: "Alargamento do QRS.",
      D: "Prolongamento do intervalo QT."
    },
    respostaCorreta: "A",
    comentario: "Quando V1 e V2 são posicionados acima do 4º EIC, pode surgir padrão rsR’."
  },
  {
    id: 3,
    pergunta: "Qual troca de eletrodos pode provocar linha isoelétrica em D2?",
    alternativas: {
      A: "Troca braço direito ↔ perna esquerda.",
      B: "Troca braço direito ↔ perna direita.",
      C: "Troca braço esquerdo ↔ perna direita.",
      D: "Troca membros superiores ↔ membros inferiores."
    },
    respostaCorreta: "B",
    comentario: "Na troca BD-PD, D2 = 0 (isoelétrica), pois não há diferença de potencial entre BD e PE."
  },
  {
    id: 4,
    pergunta: "Qual troca de eletrodos pode provocar linha isoelétrica em D3?",
    alternativas: {
      A: "Troca braço direito ↔ braço esquerdo.",
      B: "Troca braço esquerdo ↔ perna direita.",
      C: "Troca braço direito ↔ perna direita.",
      D: "Troca braço direito ↔ perna esquerda."
    },
    respostaCorreta: "B",
    comentario: "Na troca BE-PD, D3 = 0 (isoelétrica), já que BE e PE passam a estar no mesmo polo elétrico."
  },
  {
    id: 5,
    pergunta: "Qual troca de eletrodos pode provocar linha isoelétrica em D1?",
    alternativas: {
      A: "Troca membros superiores ↔ membros inferiores.",
      B: "Troca braço direito ↔ perna esquerda.",
      C: "Troca braço direito ↔ perna direita.",
      D: "Troca braço esquerdo ↔ perna direita."
    },
    respostaCorreta: "A",
    comentario: "Quando os eletrodos dos MMSS são trocados com os MMII, D1 = 0 (isoelétrica)."
  },
  {
    id: 6,
    pergunta: "Qual troca de eletrodos pode simular ritmo atrial ectópico?",
    alternativas: {
      A: "Troca braço direito ↔ perna esquerda.",
      B: "Troca braço esquerdo ↔ perna direita.",
      C: "Troca membros superiores ↔ membros inferiores.",
      D: "Troca perna direita ↔ perna esquerda."
    },
    respostaCorreta: "A",
    comentario: "A troca BD-PE pode gerar ondas P negativas em D1, D2 e D3, simulando ritmo atrial ectópico."
  },
  {
    id: 7,
    pergunta: "O que é o sinal de Abdollah?",
    alternativas: {
      A: "P maior em D2 do que em D1.",
      B: "P maior em D1 do que em D2 após troca BE-PE.",
      C: "P negativa em D3 por inversão.",
      D: "Onda isoelétrica em D1."
    },
    respostaCorreta: "B",
    comentario: "O sinal de Abdollah ocorre na troca BE-PE, quando a onda P se apresenta mais ampla em D1 do que em D2, ao contrário do esperado."
  },
  {
    id: 8,
    pergunta: "O que acontece quando trocamos os eletrodos da perna esquerda com a perna direita?",
    alternativas: {
      A: "D2 e D3 ficam isoelétricos.",
      B: "Não há alteração significativa no ECG.",
      C: "Onda P negativa em D1.",
      D: "Inversão entre aVR e aVL."
    },
    respostaCorreta: "B",
    comentario: "A troca PE-PD não altera as derivações, já que a perna direita é eletrodo neutro."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo19ECG.length);
  return questionarioModulo19ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo19ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo19ECG.length));
}
