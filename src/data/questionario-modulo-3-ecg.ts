// Questionário do Módulo 3 - Mestre do ECG
// Intervalo PR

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

export const questionarioModulo3ECG: Questao[] = [
  {
    id: 1,
    pergunta: "Sobre os intervalos e segmentos do ECG, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O intervalo PR é medido do início da onda P até o início do complexo QRS.",
      B: "O segmento PR corresponde ao pequeno atraso da condução no nó AV, sendo uma linha isoelétrica.",
      C: "O segmento ST representa a linha isoelétrica entre o complexo QRS e a onda T.",
      D: "O intervalo PR é medido do final da onda P até o final do complexo QRS."
    },
    respostaCorreta: "D",
    comentario: "O intervalo PR vai do início da onda P até o início do QRS."
  },
  {
    id: 2,
    pergunta: "Sobre as funções do nó atrioventricular (AV), assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O nó AV retarda a condução do estímulo, permitindo a contração atrial antes da ventricular.",
      B: "O nó AV funciona como marcapasso secundário, podendo gerar ritmos de escape juncional.",
      C: "O nó AV bloqueia completamente a passagem do estímulo, impedindo a ativação dos ventrículos em condições fisiológicas normais.",
      D: "O nó AV atua como filtro, limitando a condução de frequências atriais muito elevadas."
    },
    respostaCorreta: "C",
    comentario: "O nó AV não bloqueia completamente a condução em condições normais. Ele retarda o estímulo, pode assumir o ritmo em escape e atua como filtro contra altas frequências atriais."
  },
  {
    id: 3,
    pergunta: "Sobre as causas de intervalo PR curto, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "Presença de via acessória, como na síndrome de Wolff-Parkinson-White (WPW).",
      B: "Condução acelerada pelo nó AV.",
      C: "Ritmo juncional.",
      D: "Bloqueio atrioventricular de primeiro grau."
    },
    respostaCorreta: "D",
    comentario: "O BAV de primeiro grau prolonga o PR (> 200 ms). Intervalo PR curto é visto na pré-excitação ventricular (WPW), na condução AV acelerada ou em ritmos juncionais."
  },
  {
    id: 4,
    pergunta: "Assinale a alternativa CORRETA em relação ao infradesnivelamento do segmento PR:",
    alternativas: {
      A: "O infradesnivelamento do PR é um dos sinais de pericardite aguda.",
      B: "O infradesnivelamento do PR indica bloqueio atrioventricular avançado.",
      C: "O infradesnivelamento do PR é típico do ritmo idioventricular acelerado.",
      D: "O infradesnivelamento do PR é diagnóstico de síndrome de Wolff-Parkinson-White."
    },
    respostaCorreta: "A",
    comentario: "O infradesnivelamento do PR é um achado típico da pericardite aguda, podendo ser associado a supradesnivelamento difuso do segmento ST."
  },
  {
    id: 5,
    pergunta: "Sobre o bloqueio atrioventricular (BAV) de primeiro grau, assinale a alternativa correta:",
    alternativas: {
      A: "Caracteriza-se por intervalo PR < 120 ms, com condução 1:1 entre átrios e ventrículos.",
      B: "Caracteriza-se por prolongamento do intervalo PR (> 200 ms), mas sem falha de condução atrioventricular.",
      C: "Caracteriza-se por ondas P sem relação com o QRS.",
      D: "É sempre uma condição maligna, obrigatoriamente associada a indicação marcapasso definitivo."
    },
    respostaCorreta: "B",
    comentario: "O BAV de 1º grau é definido por PR prolongado, mas com condução preservada 1:1. Geralmete de caráter benigno."
  },
  {
    id: 6,
    pergunta: "Qual é a alteração eletrocardiográfica característica da pericardite aguda?",
    alternativas: {
      A: "Supradesnivelamento difuso do segmento ST associado a infradesnivelamento do PR.",
      B: "Supradesnivelamento localizado do ST em apenas uma parede.",
      C: "Infradesnivelamento de ST em múltiplas derivações sem supra.",
      D: "Onda Q patológica em derivações anteriores."
    },
    respostaCorreta: "A",
    comentario: "Na pericardite aguda é típico observar supradesnivelamento difuso de ST (côncavo) associado ao infradesnivelamento do segmento PR."
  },
  {
    id: 7,
    pergunta: "Sobre o padrão de pré-excitação ventricular, assinale a alternativa correta:",
    alternativas: {
      A: "Caracteriza-se por intervalo PR curto e presença de onda delta no início do QRS.",
      B: "Caracteriza-se por intervalo PR prolongado com bloqueio AV.",
      C: "É definida por ondas P serrilhadas sem relação com o QRS.",
      D: "Não apresenta risco de taquiarritmias supraventriculares."
    },
    respostaCorreta: "A",
    comentario: "A WPW apresenta PR curto, onda delta e QRS alargado, devido à condução do estímulo ventricular por via acessória. Pode predispor a taquicardias reentrantes."
  },
  {
    id: 8,
    pergunta: "Sobre o intervalo PR e suas alterações, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O intervalo PR normal varia entre 120 e 200 ms.",
      B: "Intervalo PR menor que 120 ms pode indicar presença de via acessória ou ritmo juncional.",
      C: "Intervalo PR maior que 200 ms caracteriza bloqueio atrioventricular de 1º grau.",
      D: "Intervalo PR encurtado é o achado típico da pericardite aguda."
    },
    respostaCorreta: "D",
    comentario: "Na pericardite aguda, o achado característico é o infradesnivelamento do segmento PR associado a supradesnivelamento difuso do ST, e não simplesmente o encurtamento do intervalo PR."
  },
  {
    id: 9,
    pergunta: "Sobre a interpretação do intervalo PR e suas alterações clínicas, assinale a alternativa correta:",
    alternativas: {
      A: "Intervalo PR curto associado a onda delta e QRS alargado sugere pré-excitação ventricular.",
      B: "Intervalo PR longo, com ausência de condução 1:1 entre P e QRS, define BAV de 1º grau.",
      C: "Intervalo PR normal exclui completamente a presença de doenças de condução atrioventricular.",
      D: "O infradesnivelamento do segmento PR é achado exclusivo da pericardite aguda."
    },
    respostaCorreta: "A",
    comentario: "Na pré-excitação ventricular há PR curto, onda delta e QRS alargado, devido à condução por via acessória. O BAV de 1º grau mantém condução 1:1, apenas com PR > 200 ms. O intervalo PR normal não exclui doença, e o infradesnivelamento não é exclusivo da pericardite aguda, sendo descrito também no infarto atrial."
  },
  {
    id: 10,
    pergunta: "Sobre o intervalo PR e sua relação com o ritmo juncional, assinale a alternativa correta:",
    alternativas: {
      A: "No ritmo juncional típico, o intervalo PR é sempre prolongado (> 200 ms), pois o estímulo precisa percorrer lentamente o nó AV.",
      B: "No ritmo juncional, as ondas P podem surgir antes, durante ou após o QRS, o que explica a variação ou ausência do intervalo PR.",
      C: "O intervalo PR normal (120–200 ms) é o achado característico do ritmo juncional, diferenciando-o do ritmo sinusal.",
      D: "No ritmo juncional, as ondas P nunca estão presentes, o que impede qualquer avaliação do intervalo PR."
    },
    respostaCorreta: "B",
    comentario: "No ritmo juncional, o estímulo elétrico parte do nó AV, e por isso a ativação dos átrios pode ocorrer antes, ao mesmo tempo ou após a ativação ventricular. Assim, a onda P pode aparecer antes, durante ou depois do QRS, o que leva a um intervalo PR encurtado, ausente ou até impossível de medir, diferentemente do padrão fixo observado no ritmo sinusal."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo3ECG.length);
  return questionarioModulo3ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo3ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo3ECG.length));
}
