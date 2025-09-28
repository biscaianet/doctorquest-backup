// Questionário do Módulo 10 - Mestre do ECG
// Diagnóstico Diferencial do Supra de ST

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

export const questionarioModulo10ECG: Questao[] = [
  {
    id: 1,
    pergunta: "São causas reconhecidas de supradesnivelamento do segmento ST, exceto:",
    alternativas: {
      A: "Pericardite aguda.",
      B: "Síndrome de Brugada.",
      C: "Envenenamento por picada de escorpião.",
      D: "Intoxicação digitálica."
    },
    respostaCorreta: "D",
    comentario: "A intoxicação digitálica não causa supradesnivelamento do segmento ST, porque seu efeito eletrocardiográfico típico é a modificação da repolarização ventricular com infra do segmento ST em \"colher\"."
  },
  {
    id: 2,
    pergunta: "São causas de supradesnivelamento do segmento ST, exceto:",
    alternativas: {
      A: "Síndrome de Takotsubo.",
      B: "Oclusão coronária aguda.",
      C: "Aneurisma de ventrículo esquerdo.",
      D: "Caridomiopatia hipertrófica."
    },
    respostaCorreta: "D",
    comentario: "Na CMH, o ECG mostra com frequência ondas Q profundas (pseudo-infarto) e alterações secundárias da repolarização, como infradesnivelamento de ST e inversão de ondas T ."
  },
  {
    id: 3,
    pergunta: "No diagnóstico diferencial entre supradesnivelamento normal e infarto agudo da parede anterior, qual ferramenta pode auxiliar na interpretação do ECG?",
    alternativas: {
      A: "Critérios de Sgarbossa.",
      B: "Índice de Morris.",
      C: "Fórmula de 4 variáveis.",
      D: "Escore de CHA₂DS₂-VA."
    },
    respostaCorreta: "C",
    comentario: "A fórmula de 4 variáveis foi desenvolvida para diferenciar o supra normal de uma oclusão da descendente anterior."
  },
  {
    id: 4,
    pergunta: "O supradesnivelamento de ST pode ocorrer na presença de SVE ou BRE. Sobre esses achados, é correto afirmar:",
    alternativas: {
      A: "Sempre indicam infarto agudo.",
      B: "São esperados e seguem a regra da discordância apropriada.",
      C: "Ocorrem apenas em derivação aVR.",
      D: "Devem ser tratados como equivalentes de IAM."
    },
    respostaCorreta: "B",
    comentario: "Na SVE e no BRE, o supra de ST em V1–V3 com morfologia côncava representa a discordância apropriada e não deve ser interpretado automaticamente como IAM."
  },
  {
    id: 5,
    pergunta: "No ECG, qual achado favorece o diagnóstico de pericardite aguda em vez de infarto agudo do miocárdio?",
    alternativas: {
      A: "Supradesnivelamento localizado em território coronariano específico.",
      B: "Presença de ondas Q patológicas.",
      C: "Infradesnivelamento do PR.",
      D: "Supradesnivelamento convexo do ST."
    },
    respostaCorreta: "C",
    comentario: "O infradesnivelamento do PR é um achado característico e relativamente específico da pericardite aguda, enquanto o IAM costuma cursar com supradesnivelamento localizado e ondas Q patológicas."
  },
  {
    id: 6,
    pergunta: "O aneurisma de ventrículo esquerdo, complicação de IAM prévio, apresenta no ECG:",
    alternativas: {
      A: "Supradesnivelamento transitório e dinâmico do ST.",
      B: "Supradesnivelamento persistente do ST com ondas Q patológicas.",
      C: "Infradesnivelamento difuso do ST.",
      D: "Normalização completa do ECG após semanas."
    },
    respostaCorreta: "B",
    comentario: "O aneurisma ventricular esquerdo causa supra persistente do ST nas derivações anteriores associado a ondas Q profundas e patológicas, sendo uma alteração estática, diferentemente do IAM."
  },
  {
    id: 7,
    pergunta: "Qual característica pode ajudar a diferenciar síndrome de Takotsubo de infarto agudo do miocárdio com supra de ST?",
    alternativas: {
      A: "Ausência de dor torácica.",
      B: "O intervalo QTc > 500 ms.",
      C: "Presença de ondas Q fixas.",
      D: "Supradesnivelamento localizado em uma artéria coronária específica."
    },
    respostaCorreta: "B",
    comentario: "A síndrome de Takotsubo frequentemente cursa com QTc prolongado (> 500 ms) na fase aguda."
  },
  {
    id: 8,
    pergunta: "Após cardioversão elétrica, qual afirmação sobre supradesnivelamento do segmento ST está mais correta?",
    alternativas: {
      A: "É comum, persiste por mais de 24 horas e indica OCA que exige cateterismo emergente.",
      B: "Pode ocorrer de forma transitória, geralmente sem alterações recíprocas e resolve-se rapidamente; deve ser interpretado à luz do contexto clínico.",
      C: "A presença de supra após cardioversão exclui miopericardite.",
      D: "O supra pós-cardioversão ocorre apenas em derivações inferiores e sempre acompanha ondas Q patológicas."
    },
    respostaCorreta: "C",
    comentario: "A cardioversão pode gerar supra de ST transitório por corrente de lesão elétrica, mais evidente nos vetores próximos aos eletrodos, sem padrão recíproco e regredindo em minutos a poucas horas. Persistência, evolução dinâmica ou quadro clínico compatível devem motivar investigação para OCA."
  },
  {
    id: 9,
    pergunta: "Homem de 60 anos, com dor torácica, apresenta ECG com supradesnivelamento persistente do ST em V1–V4 associado a complexos QS, sem evolução dinâmica nos exames seriados. O diagnóstico mais provável é:",
    alternativas: {
      A: "IAM anteroapical.",
      B: "Aneurisma de ventrículo esquerdo.",
      C: "Pericardite aguda.",
      D: "Takotsubo."
    },
    respostaCorreta: "B",
    comentario: "O supradesnivelamento persistente associado a ondas Q patológicas em derivações anteriores, sem evolução ao longo do tempo, é típico do aneurisma ventricular esquerdo."
  },
  {
    id: 10,
    pergunta: "Mulher de 65 anos, pós-menopausa, após estresse emocional intenso, apresenta dor torácica. O ECG mostra supradesnivelamento de ST em V2–V6 e QTc prolongado (> 500 ms). Qual o diagnóstico mais provável?",
    alternativas: {
      A: "Infarto agudo da parede anterior.",
      B: "Síndrome de Takotsubo.",
      C: "Miocardite viral.",
      D: "Repolarização precoce."
    },
    respostaCorreta: "B",
    comentario: "O quadro clínico típico em mulheres pós-menopausa associado a estresse emocional, supra de ST em precordiais e QTc prolongado é altamente sugestivo de síndrome de Takotsubo. Entretanto, o diagnóstico de IAM deve ser afastado e a cineangiocoronariografia solicitada."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo10ECG.length);
  return questionarioModulo10ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo10ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo10ECG.length));
}
