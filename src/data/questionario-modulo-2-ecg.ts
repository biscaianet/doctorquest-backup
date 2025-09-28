// Questionário do Módulo 2 - Mestre do ECG
// Onda P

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

export const questionarioModulo2ECG: Questao[] = [
  {
    id: 1,
    pergunta: "Sobre a despolarização atrial e sua representação no eletrocardiograma, assinale a alternativa correta:",
    alternativas: {
      A: "A despolarização atrial inicia-se no nó AV e se propaga apenas para o átrio direito, sendo registrada pela onda Q.",
      B: "A onda P corresponde à repolarização atrial, com porção inicial do átrio esquerdo e porção final do átrio direito.",
      C: "A despolarização atrial forma um vetor global da esquerda para a direita e para frente, resultando na onda Ta.",
      D: "A onda P representa a despolarização atrial: sua porção inicial corresponde ao átrio direito e a porção final ao átrio esquerdo."
    },
    respostaCorreta: "D",
    comentario: "A onda P é a manifestação da despolarização atrial. A porção inicial corresponde à ativação do átrio direito, e a porção final ao átrio esquerdo, propagando-se principalmente da direita para a esquerda. A repolarização atrial é representada pela onda Ta, que geralmente não é visível por ser de baixa amplitude e coincidir com o complexo QRS."
  },
  {
    id: 2,
    pergunta: "Sobre as características do ritmo sinusal no eletrocardiograma, assinale a alternativa correta:",
    alternativas: {
      A: "O ritmo sinusal é definido pela presença de ondas P negativas em D1 e aVF, com frequência entre 40 e 60 bpm",
      B: "O ritmo sinusal ocorre quando cada onda P é seguida por um QRS, com ondas P positivas em D1, D2 e aVF e frequência entre 50 e 100 bpm",
      C: "O ritmo sinusal caracteriza-se por ondas P positivas em D1, aVR e V1.",
      D: "O ritmo sinusal é definido por ondas P de morfologia plus-minus e intervalos PR fixos"
    },
    respostaCorreta: "B",
    comentario: "O ritmo sinusal normal é caracterizado por ondas P positivas em D1, D2 e aVF, frequência entre 50–100 bpm e relação P:QRS de 1:1. Além disso, apresenta intervalos RR regulares e morfologia estável da onda P."
  },
  {
    id: 3,
    pergunta: "Sobre o ritmo atrial ectópico no eletrocardiograma, assinale a alternativa correta:",
    alternativas: {
      A: "O ritmo atrial ectópico apresenta ondas P idênticas às do ritmo sinusal, com frequência cardíaca entre 100 e 150 bpm.",
      B: "O ritmo atrial ectópico resulta de falha do nó AV, apresentando ondas P invertidas em todas as derivações e intervalo PR sempre curto (< 120 ms).",
      C: "O ritmo atrial ectópico apresenta ondas P de morfologia diferente da sinusal.",
      D: "O ritmo atrial ectópico é definido pela ausência completa de ondas P, devendo ser diagnosticado pela regularidade dos intervalos RR."
    },
    respostaCorreta: "C",
    comentario: "O ritmo atrial ectópico surge quando outro foco atrial assume a função de marcapasso. Caracteriza-se por ondas P de morfologia distinta da sinusal e frequência entre 50–100 bpm. Quando o foco está na porção inferior dos átrios, as ondas P ficam negativas em derivações inferiores."
  },
  {
    id: 4,
    pergunta: "Sobre os ritmos de escape, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O nó AV pode assumir a função de marcapasso em casos de falha do nó sinusal, originando um ritmo de escape juncional com frequência entre 40 e 60 bpm.",
      B: "O ritmo de escape ventricular apresenta QRS largo (> 120 ms) e frequência geralmente < 40 bpm.",
      C: "A hierarquia dos marcapassos segue a taxa de despolarização espontânea: o foco mais lento sempre domina sobre os mais rápidos.",
      D: "No ritmo de escape juncional, a ativação simultânea de átrios e ventrículos pode gerar ondas P antes, durante ou após o QRS."
    },
    respostaCorreta: "C",
    comentario: "A hierarquia segue o princípio de que o foco mais rápido domina e inibe os demais. Assim, o nó sinusal (50–100 bpm) suprime o nó AV (40–60 bpm), que por sua vez suprime os focos ventriculares (< 40 bpm). Portanto, a alternativa C está incorreta."
  },
  {
    id: 5,
    pergunta: "Sobre as definições de taquiarritmias e do ritmo idioventricular acelerado (RIVA), assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O ritmo idioventricular acelerado (RIVA) se apresenta com QRS largo e frequência entre 40 e 110 bpm, podendo ocorrer em reperfusão pós-IAM.",
      B: "Taquicardias de QRS estreito (≤ 120 ms) são, em geral, de origem supraventricular.",
      C: "Taquicardias de QRS largo (> 120 ms) podem ser ventriculares ou supraventriculares com condução aberrante.",
      D: "Toda taquicardia de QRS largo é provocada por taquicardia ventricular."
    },
    respostaCorreta: "D",
    comentario: "Nem toda taquicardia de QRS largo é de origem ventricular. Embora a taquicardia ventricular seja a principal causa, um QRS alargado também pode ocorrer em taquicardias supraventriculares com condução aberrante ou taquicardias supraventriculares que conduzem por via acessória."
  },
  {
    id: 6,
    pergunta: "Sobre a identificação de fibrilação atrial (FA) e flutter atrial (FLA) no eletrocardiograma, assinale a alternativa correta:",
    alternativas: {
      A: "A fibrilação atrial é caracterizada por ondas P regulares e idênticas, seguidas por QRS estreito e ritmo regular.",
      B: "O flutter atrial é identificado pela ausência completa de ondas atriais e por um traçado totalmente irregular, sem padrão definido.",
      C: "A fibrilação atrial mostra ausência de ondas P bem definidas, presença de ondas fibrilatórias irregulares e ritmo ventricular irregularmente irregular.",
      D: "O flutter atrial apresenta ondas P negativas e simétricas em todas as derivações, sem aspecto serrilhado."
    },
    respostaCorreta: "C",
    comentario: "A fibrilação atrial se caracteriza pela ausência de ondas P nítidas e pela presença de ondas fibrilatórias de baixa amplitude, associadas a um ritmo ventricular irregularmente irregular. O flutter atrial, ao contrário, apresenta ondas em “dente de serra” (ondas F), geralmente com condução AV fixa (ex.: 2:1, 3:1)."
  },
  {
    id: 7,
    pergunta: "Ao analisar o ritmo cardíaco em um ECG, qual sequência é a mais adequada?",
    alternativas: {
      A: "Verificar intervalo QT, largura do QRS e morfologia da onda T.",
      B: "Avaliar presença e morfologia da onda P, relação P:QRS, duração do QRS e regularidade dos intervalos RR.",
      C: "Identificar apenas a largura do QRS, pois isso define a origem do ritmo.",
      D: "Confirmar apenas se a frequência cardíaca está entre 60 e 100 bpm."
    },
    respostaCorreta: "B",
    comentario: "A análise do ritmo deve ser sistemática: verificar a onda P, sua relação com QRS, largura do QRS e regularidade dos intervalos RR."
  },
  {
    id: 8,
    pergunta: "Na avaliação da regularidade do ritmo pelo ECG, qual dos achados abaixo é considerado ritmo irregularmente irregular?",
    alternativas: {
      A: "Ritmo sinusal com extrassístoles atriais ocasionais.",
      B: "Flutter atrial com condução AV 2:1.",
      C: "Fibrilação atrial.",
      D: "Taquicardia supraventricular com condução AV fixa."
    },
    respostaCorreta: "C",
    comentario: "O ritmo irregularmente irregular é típico da fibrilação atrial, devido à variabilidade da condução AV sem padrão fixo."
  },
  {
    id: 9,
    pergunta: "Sobre os métodos para cálculo da frequência cardíaca no ECG, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "Em ritmos regulares, a FC pode ser calculada dividindo 1500 pelo número de quadrados pequenos entre dois complexos QRS consecutivos.",
      B: "O método de dividir 300 pelo número de quadrados grandes entre duas ondas R é uma forma rápida de estimativa em ritmos regulares.",
      C: "Em ritmos irregulares, pode-se contar o número de complexos QRS em 6 segundos (30 quadrados grandes) e multiplicar por 10 para estimar a FC.",
      D: "Na fibrilação atrial não é possível estimar a FC apenas com o ECG."
    },
    respostaCorreta: "D",
    comentario: "Em ritmos regulares, os métodos de 1500/quadrados pequenos, 300/quadrados grandes ou 60/intervalo RR em segundos são confiáveis para estimar a FC no ECG. Em ritmos irregulares, utiliza-se a contagem de QRS em 6 segundos multiplicada por 10."
  },
  {
    id: 10,
    pergunta: "Na análise do ritmo em um ECG, um paciente apresenta ondas P visíveis, porém com morfologia diferente da sinusal, frequência de 60 bpm e intervalo PR normal. Assinale a alternativa correta:",
    alternativas: {
      A: "Trata-se de ritmo sinusal normal, pois a frequência está entre 50–100 bpm.",
      B: "Trata-se de ritmo atrial ectópico, caracterizado por ondas P de morfologia diferente, frequência < 100 bpm.",
      C: "Trata-se de ritmo de escape juncional, pois há ondas P visíveis antes de cada QRS.",
      D: "Trata-se de ritmo ventricular de escape, pois a morfologia das ondas P é diferente da sinusal."
    },
    respostaCorreta: "B",
    comentario: "O ritmo atrial ectópico ocorre quando outro foco atrial assume a função de marcapasso. Caracteriza-se por frequência geralmente entre 50–100 bpm e ondas P de morfologia diferente da sinusal."
  },
  {
    id: 11,
    pergunta: "São critérios de sobrecarga atrial direita, exceto:",
    alternativas: {
      A: "Aumento da amplitude da onda P em D2 > 2,5 mm.",
      B: "Aumento da amplitude da porção positiva da onda P em V1 > 1,5 mm.",
      C: "Aumento da duração da onda P em D 2 > 120 ms.",
      D: "Complexo qR em V1."
    },
    respostaCorreta: "C",
    comentario: "O aumento da duração da onda P em D2, D3 e aVF corresponde ao bloqueio interatrial. Complexo qR em V1 é um sinal indireto de sobrecarga atrial direita conhecido como sinal de Sodi-Pallares."
  },
  {
    id: 12,
    pergunta: "Sobre os bloqueios interatriais (BIA), seus critérios eletrocardiográficos, mecanismos e implicações clínicas, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O BIA de 1º grau é definido por onda P ≥ 120 ms, que pode se apresentar bífida em derivações como D2, D3 e aVF.",
      B: "O BIA avançado (3º grau) apresenta onda P ≥ 120 ms com morfologia plus-minus em derivações inferiores, indicando bloqueio na região de Bachmann com condução retrógrada pelo seio coronário.",
      C: "A associação do BIA com arritmias supraventriculares é conhecida como síndrome de Beyés.",
      D: "A presença de onda P > 120 ms no ECG é um marcador altamente específico de sobrecarga atrial esquerda (SAE), sendo critério isolado confiável para este diagnóstico."
    },
    respostaCorreta: "D",
    comentario: "A presença de onda P > 120 ms no ECG é um marcador altamente específico de sobrecarga atrial esquerda (SAE), sendo critério isolado confiável para este diagnóstico."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo2ECG.length);
  return questionarioModulo2ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo2ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo2ECG.length));
}
