// Questionário do Módulo 17 - Mestre do ECG
// Doenças Clínicas - Questões Reais Extraídas do Excel Original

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

export const questionarioModulo17ECG: Questao[] = [
  {
    id: 1,
    pergunta: "No tromboembolismo pulmonar, diversos achados eletrocardiográficos podem estar presentes. Assinale a alternativa CORRETA:",
    alternativas: {
      A: "O padrão S1Q3T3 é altamente sensível e está presente em quase todos os casos.",
      B: "O achado mais frequente é taquicardia sinusal.",
      C: "O bloqueio de ramo esquerdo é característico do TEP.",
      D: "O infradesnivelamento difuso do ST é o achado mais típico."
    },
    respostaCorreta: "B",
    comentario: "No TEP, a alteração mais comum é a taquicardia sinusal. O padrão clássico S1Q3T3 pode estar presente, mas é pouco sensível. Outros achados incluem BRD, desvio de eixo para a direita e inversões de onda T em precordiais direitas."
  },
  {
    id: 2,
    pergunta: "Qual alteração é mais típica da hipercalemia no ECG?",
    alternativas: {
      A: "Onda T apiculada, simétrica, de base estreita.",
      B: "Onda U proeminente.",
      C: "QT longo com ST retificado.",
      D: "Supradesnivelamento difuso do ST."
    },
    respostaCorreta: "A",
    comentario: "A hipercalemia evolui com onda T apiculada, achatamento da onda P, alargamento progressivo do QRS e pode evoluir para padrão sinusoidal. Arritmias malignas, FV e assistolia podem ocorrer."
  },
  {
    id: 3,
    pergunta: "No tamponamento cardíaco, qual achado eletrocardiográfico pode estar presente?",
    alternativas: {
      A: "Alternância elétrica do QRS.",
      B: "Onda delta.",
      C: "Onda P apiculada.",
      D: "Bloqueio AV de 3º grau."
    },
    respostaCorreta: "A",
    comentario: "O tamponamento pode cursar com alternância elétrica dos complexos QRS, devido ao balanço do coração dentro do derrame pericárdico, além de taquicardia sinusal e baixa voltagem difusa."
  },
  {
    id: 4,
    pergunta: "Na pericardite aguda, qual é o achado mais específico no ECG?",
    alternativas: {
      A: "Onda T apiculada.",
      B: "Infradesnivelamento difuso do segmento ST.",
      C: "Infradesnivelamento do segmento PR.",
      D: "Onda U aumentada."
    },
    respostaCorreta: "C",
    comentario: "O infradesnivelamento do PR é bastante específico, refletindo inflamação atrial. Associado ao supradesnivelamento difuso do ST e ao sinal de Spodick, ajuda a diferenciar da síndrome coronariana aguda."
  },
  {
    id: 5,
    pergunta: "Qual método auxilia a diferenciar pericardite de repolarização precoce no ECG?",
    alternativas: {
      A: "Fórmula de 4 variáveis.",
      B: "Razão ST/T em V6 > 0,25.",
      C: "Presença de onda delta.",
      D: "Cálculo do intervalo HV."
    },
    respostaCorreta: "B",
    comentario: "Na pericardite, a razão ST/T em V6 > 0,25 é sugestiva, enquanto valores menores favorecem repolarização precoce. O sinal de Spodick também é um marcador útil."
  },
  {
    id: 6,
    pergunta: "No hipotireoidismo, qual achado eletrocardiográfico pode estar presente?",
    alternativas: {
      A: "Taquicardia sinusal.",
      B: "QTc curto.",
      C: "Baixa voltagem do QRS.",
      D: "Onda T apiculada."
    },
    respostaCorreta: "C",
    comentario: "O hipotireoidismo pode cursar com baixa voltagem, bradicardia sinusal, inversão da onda T, bloqueios AV e prolongamento do QTc, além de derrame pericárdico em até 25% dos casos."
  },
  {
    id: 7,
    pergunta: "No hipertireoidismo, qual arritmia está frequentemente associada?",
    alternativas: {
      A: "Fibrilação atrial.",
      B: "Bloqueio AV total.",
      C: "Bradicardia sinusal.",
      D: "Dissociação AV."
    },
    respostaCorreta: "A",
    comentario: "A fibrilação atrial ocorre em até 22% dos casos de hipertireoidismo, sendo mais comum em idosos. A alteração mais frequente, contudo, é a taquicardia sinusal."
  },
  {
    id: 8,
    pergunta: "Qual efeito eletrocardiográfico pode ser observado em pacientes em uso de sotalol?",
    alternativas: {
      A: "Onda U aumentada.",
      B: "QTc prolongado.",
      C: "Onda P bífida.",
      D: "Infradesnivelamento do PR."
    },
    respostaCorreta: "B",
    comentario: "O sotalol prolonga o QTc por bloqueio dos canais de potássio, podendo causar Torsades de Pointes em até 2% dos pacientes. Além disso, reduz a FC e pode provocar BAVs."
  },
  {
    id: 9,
    pergunta: "Qual é o achado típico de intoxicação por betabloqueador no ECG?",
    alternativas: {
      A: "Onda T apiculada.",
      B: "Bradicardia sinusal.",
      C: "Taquicardia supraventricular.",
      D: "Prolongamento de QT."
    },
    respostaCorreta: "B",
    comentario: "A intoxicação por betabloqueadores geralmente leva a bradicardia sinusal e bloqueios AV de variados graus. O tratamento pode exigir medidas como glucagon e suporte avançado."
  },
  {
    id: 10,
    pergunta: "Qual das classes abaixo NÃO está associada ao prolongamento do intervalo QT e risco de Torsades de Pointes?",
    alternativas: {
      A: "Antiarrítmicos classe Ia e III (ex.: quinidina, sotalol).",
      B: "Antibióticos macrolídeos e fluoroquinolonas.",
      C: "Neurolépticos (ex.: haloperidol, clorpromazina).",
      D: "Betabloqueadores (ex.: propranolol, metoprolol)."
    },
    respostaCorreta: "D",
    comentario: "Diversas drogas podem prolongar o QT e predispor à Torsades de Pointes, como antiarrítmicos (Ia e III), antibióticos (macrolídeos, fluoroquinolonas), antidepressivos tricíclicos e neurolépticos. Os betabloqueadores não causam aumento do QT — eles podem levar a bradicardia ou bloqueios AV, mas não estão associados a prolongamento significativo do intervalo QT."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo17ECG.length);
  return questionarioModulo17ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo17ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo17ECG.length));
}