// Questionário do Módulo 16 - Mestre do ECG
// Casos Clínicos e Revisão 3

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

export const questionarioModulo16ECG: Questao[] = [
  {
    id: 1,
    pergunta: "Em relação aos critérios e algoritmos eletrocardiográficos para o diagnóstico de taquicardia ventricular (TV), assinale a INCORRETA:",
    alternativas: {
      A: "A presença de dissociação atrioventricular é altamente sugestiva de TV.",
      B: "É praticamente impossível diferenciar TV de TRAV antidrômica.",
      C: "Os sintomas e o estado hemodinâmico do paciente são extremamente úteis no diagnóstico diferencial entre TV e TSV. Presença de hipotensão, dor torácica e rebaixamento do nível de consciência corroboram para o diagnóstico de TV.",
      D: "No departamento de emergência o diagnóstico preciso de uma taquicardia de QRS largo não é tão importante para a tomada de decisão imediata. Em pacientes instáveis, podemos assumir o diagnóstico de TV e proceder a CVE sincronizada imediatamente."
    },
    respostaCorreta: "C",
    comentario: "O diagnóstico diferencial entre TV e TSV deve ser baseado em critérios eletrocardiográficos. Sintomas ajudam na decisão terapêutica, mas não auxiliam no diagnóstico diferencial das taquicardias de QRS largo."
  },
  {
    id: 2,
    pergunta: "Todos os critérios abaixo sugerem TV, EXCETO:",
    alternativas: {
      A: "Batimento de captura.",
      B: "Concordância precordial negativa.",
      C: "Intervalo RS > 100 ms em qualquer derivação precordial.",
      D: "Vi/Vt > 1."
    },
    respostaCorreta: "D",
    comentario: "Vi/Vt > 1 sugere taquicardia supraventricular. No algoritmo de Vereckei o Vi/Vt < 1 sugere TV."
  },
  {
    id: 3,
    pergunta: "Sobre as bradicardias, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "A síndrome bradi-taqui é uma forma de apresentação da doença do nó sinusal.",
      B: "O BSA de 3º grau é observado no ECG como um ritmo de escape.",
      C: "O BAV de 2º grau tipo II pode apresentar prolongamento progressivo do intervalo PR e o sítio de bloqueio geralmente é nodal.",
      D: "No BAV avançado a condução AV é ≥ 3:1."
    },
    respostaCorreta: "C",
    comentario: "O BAV de 2º grau tipo II não apresenta alongamento progressivo do PR; trata-se de bloqueio súbito e geralmente infranodal (His-Purkinje), de pior prognóstico."
  },
  {
    id: 4,
    pergunta: "São causas de inversão de onda T, exceto:",
    alternativas: {
      A: "Cardiomiopatias.",
      B: "Miocardite.",
      C: "Isquemia aguda como achado primário e isolado.",
      D: "Hiperventilação."
    },
    respostaCorreta: "C",
    comentario: "A inversão de onda T pode estar presente em múltiplas condições, mas no contexto de uma síndrome coronária aguda é geralmente uma alteração pós-isquêmica ou de reperfusão."
  },
  {
    id: 5,
    pergunta: "Sobre taquicardias de complexo QRS estreito, assinale a alternativa correta:",
    alternativas: {
      A: "Ondas P invisíveis são patognomônicas de taquicardia por reentrada nodal.",
      B: "Frequência ventricular mais elevada que a frequência atrial é patognomônica de TV, logo, só podemos estar diante de uma taquicardia ventricular fascicular.",
      C: "As taquicardias de RP longo são: taquicardia atrial, taquicardia de Coumel e TRN atípica. ",
      D: "Diante de uma taquicardia com RP > 70 ms, a taquicardia por reentrada AV não é uma opção por ter RP longo."
    },
    respostaCorreta: "C",
    comentario: "A taquicardia atrial, a taquicardia de Coumel e a TRN atípica geralmente se manifestam com RP longo. "
  },
  {
    id: 6,
    pergunta: "Sobre segmento ST-T, é incorreto afirmar:",
    alternativas: {
      A: "O cálculo do QTc, pela fórmula de Bazzet é fidedigno para frequências cardíacas que variam entre 40 a 110 bpm.",
      B: "O uso de derivações elevadas pode desmascarar a síndrome de Brugada e fechar diagnóstico.",
      C: "O QT pode ser prolongado por antiarrítmicos, antipsicóticos e antibióticos.",
      D: "Na medida do intervalo QT, deve-se excluir a onda U."
    },
    respostaCorreta: "A",
    comentario: "A fórmula de Bazett é menos precisa fora da faixa de 60–100 bpm, podendo superestimar ou subestimar o QTc."
  },
  {
    id: 7,
    pergunta: "Sobre as extrassístoles ventriculares, assinale a alternativa correta:",
    alternativas: {
      A: "Sempre indicam cardiopatia estrutural grave.",
      B: "Quando muito frequentes, podem causar disfunção ventricular.",
      C: "São sempre patológicas em pacientes jovens.",
      D: "Apresentam QRS estreito, porém com morfologia diferente do batimento sinusal."
    },
    respostaCorreta: "B",
    comentario: "Embora muitas vezes benignas, as extrassístoles ventriculares frequentes podem levar à taquicardiomiopatia."
  },
  {
    id: 8,
    pergunta: "Qual das alternativas descreve corretamente as características da Torsades de Pointes?",
    alternativas: {
      A: "TV polimórfica associada a intervalo QT curto.",
      B: "Associada ao prolongamento do QT, com QRS \"girando\" em torno da linha de base.",
      C: "Sempre sustentada e de longa duração.",
      D: "Não está relacionada a pós-potenciais precoces."
    },
    respostaCorreta: "B",
    comentario: "A Torsades de Pointes é uma forma de TV polimórfica relacionada ao QT longo, caracterizada por QRS de amplitude variável que parecem \"torcer\" ao redor da linha de base. É frequentemente precedida por ciclos curto-longo-curto e pode evoluir para FV."
  },
  {
    id: 9,
    pergunta: "Sobre a disfunção do nó sinusal (DNS), assinale a alternativa correta.",
    alternativas: {
      A: "A principal causa da DNS é a degeneração idiopática do nó sinusal, geralmente relacionada ao envelhecimento.",
      B: "As manifestações eletrocardiográficas da DNS limitam-se à bradicardia sinusal persistente.",
      C: "O bloqueio atrioventricular de 3º grau é considerado manifestação típica da DNS.",
      D: "A síndrome bradi-taqui não faz parte do espectro clínico da DNS."
    },
    respostaCorreta: "C",
    comentario: "A DNS é frequentemente causada por degeneração idiopática do nó sinusal, especialmente em idosos. Suas manifestações eletrocardiográficas incluem bradicardia sinusal, bloqueio sinoatrial, incompetência cronotrópica, paradas sinusais e síndrome bradi-taqui. O BAVT não faz parte do espectro da DNS"
  },
  {
    id: 10,
    pergunta: "Quanto à classificação das taquicardias ventriculares (TV), é correto afirmar:",
    alternativas: {
      A: "Toda TV monomórfica é sustentada.",
      B: "TV não sustentada dura menos de 30 segundos.",
      C: "TV polimórfica ocorre apenas em corações estruturalmente normais.",
      D: "Instabilidade hemodinâmica não interfere na classificação."
    },
    respostaCorreta: "B",
    comentario: "A TV é classificada por duração (sustentada > 30 s ou com instabilidade; não sustentada < 30 s), morfologia (monomórfica ou polimórfica) e impacto hemodinâmico (estável ou instável)."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo16ECG.length);
  return questionarioModulo16ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo16ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo16ECG.length));
}
