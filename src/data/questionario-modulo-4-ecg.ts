// Questionário do Módulo 4 - Mestre do ECG
// Sistema de Condução Cardíaco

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

export const questionarioModulo4ECG: Questao[] = [
  {
    id: 1,
    pergunta: "Qual estrutura do sistema de condução cardíaco é considerada o marcapasso dominante do coração?",
    alternativas: {
      A: "Feixe de Bachmann",
      B: "Nó Atrioventricular",
      C: "Nó Sinusal",
      D: "Feixe de His"
    },
    respostaCorreta: "C",
    comentario: "O nó sinusal, localizado na parede posterolateral do átrio direito próximo à veia cava superior, apresenta a capacidade de automatismo e é o marcapasso dominante do coração."
  },
  {
    id: 2,
    pergunta: "Qual estrutura conduz preferencialmente o estímulo elétrico do átrio direito ao átrio esquerdo durante o ritmo sinusal?",
    alternativas: {
      A: "Feixe de Bachmann",
      B: "Nó Sinusal",
      C: "Feixe de His",
      D: "Fascículo anterossuperior"
    },
    respostaCorreta: "A",
    comentario: "O feixe de Bachmann é a principal via de condução interatrial, transmitindo o impulso do átrio direito para o átrio esquerdo."
  },
  {
    id: 3,
    pergunta: "Assinale a alternativa correta em relação as características do nó sinusal:",
    alternativas: {
      A: "Está localizado no endocárdio do átrio direito, próximo ao triângulo de Koch, sendo a única conexão elétrica entre átrios e ventrículos.",
      B: "É uma estrutura subepicárdica alongada, localizada na parede posterolateral do átrio direito, próximo à desembocadura da veia cava superior.",
      C: "Possui células desprovidas de automatismo, dependendo exclusivamente de estímulos do sistema nervoso autônomo para iniciar a despolarização.",
      D: "Recebe suprimento arterial da coronária direita em 90% dos indivíduos e da circunflexa em apenas 10%."
    },
    respostaCorreta: "B",
    comentario: "O nó sinusal é o marcapasso dominante do coração, localizado na parede posterolateral do átrio direito, próximo à veia cava superior. Recebe irrigação principalmente da coronária direita (55–60%) e, em menor proporção, da circunflexa (40–45%). Ele tem a propriedade de automatismo, sendo capaz de gerar despolarizações espontâneas."
  },
  {
    id: 4,
    pergunta: "Sobre o nó atrioventricular (AV), assinale a alternativa correta:",
    alternativas: {
      A: "Localiza-se no subepicárdio do átrio direito, próximo à veia cava superior, sendo o marcapasso dominante do coração.",
      B: "Sua principal função é acelerar a condução do estímulo atrial para garantir que a sístole ventricular ocorra logo após a sístole atrial.",
      C: "É a única conexão elétrica normal entre átrios e ventrículos, sendo responsável por um atraso fisiológico que permite o enchimento ventricular antes da contração.",
      D: "Recebe suprimento arterial da artéria do nó AV, originada da artéria circunflexa em cerca de 90% dos indivíduos."
    },
    respostaCorreta: "C",
    comentario: "O nó atrioventricular está situado no triângulo de Koch e é a única via de conexão elétrica normal entre átrios e ventrículos. Ele promove um atraso fisiológico na condução elétrica, fundamental para permitir o enchimento ventricular antes da contração."
  },
  {
    id: 5,
    pergunta: "Sobre as funções do nó AV, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "Modula o impulso atrial transmitido aos ventrículos, produzindo um atraso que permite o enchimento ventricular antes da contração.",
      B: "Atua como filtro, limitando o número de impulsos conduzidos dos átrios para os ventrículos durante taquiarritmias atriais.",
      C: "Serve como marcapasso secundário do coração, podendo assumir o comando do ritmo quando o nó sinusal falha.",
      D: "Acelera a condução elétrica para que a contração atrial e a contração ventricular ocorram de forma simultânea, garantindo sincronia máxima."
    },
    respostaCorreta: "D",
    comentario: "O nó AV retarda, e não acelera, a condução elétrica. Esse atraso garante que o ventrículo se encha antes da contração. Além disso, o nó AV atua como filtro durante taquiarritmias e pode assumir como marcapasso secundário quando o nó sinusal falha."
  },
  {
    id: 6,
    pergunta: "Sobre o feixe de His e o sistema His-Purkinje, assinale a alternativa correta:",
    alternativas: {
      A: "O feixe de His conecta-se diretamente ao nó sinusal, atravessando o septo interatrial até alcançar os ventrículos.",
      B: "O feixe de His percorre de 1 a 2 cm antes de se dividir em ramo direito e ramo esquerdo, sendo a via inicial da condução elétrica ventricular.",
      C: "O ramo direito apresenta múltiplas ramificações proximais, enquanto o ramo esquerdo é curto e não possui divisões em fascículos.",
      D: "Os fascículos do ramo esquerdo são isolados do miocárdio por tecido conjuntivo apenas em sua porção inicial, perdendo o isolamento próximo à origem do feixe de His."
    },
    respostaCorreta: "B",
    comentario: "O feixe de His conecta-se à porção distal do nó AV, percorre cerca de 1 a 2 cm e se divide em ramo direito e esquerdo. O sistema His-Purkinje garante a rápida propagação do impulso e a contração sincronizada dos ventrículos."
  },
  {
    id: 7,
    pergunta: "Em relação ao ramo esquerdo, assinale a alternativa correta:",
    alternativas: {
      A: "O ramo esquerdo não se divide, percorrendo o septo interventricular até a ponta do ventrículo esquerdo sem ramificações.",
      B: "Divide-se em dois fascículos principais: anterossuperior e posteroinferior; em cerca de 65% dos indivíduos existe ainda um terceiro fascículo, o septal (ou anteromedial).",
      C: "O fascículo anterossuperior segue em direção ao músculo papilar posterior e termina na parede inferior do ventrículo esquerdo.",
      D: "O fascículo posteroinferior é mais delgado na porção inicial e conecta-se exclusivamente à rede de Purkinje da parede anterolateral do ventrículo esquerdo."
    },
    respostaCorreta: "B",
    comentario: "O ramo esquerdo divide-se em dois fascículos principais (anterossuperior e posteroinferior) e, em aproximadamente 65% dos indivíduos, há também um fascículo septal (ou anteromedial). O ramo direito, por outro lado, não possui essas divisões."
  },
  {
    id: 8,
    pergunta: "Sobre as teorias trifascicular e tetrafascicular do sistema de condução intraventricular, assinale a alternativa correta:",
    alternativas: {
      A: "A teoria trifascicular considera as três divisões terminais: ramo direito,  e os fascículo anterossuperior e posteroinferior do ramo esquerdo.",
      B: "A teoria tetrafascicular considera os ramos direito e esquerdo como dois fascículos principais, sem subdivisões adicionais.",
      C: "Segundo Rosembaum, o ramo esquerdo não se subdivide, formando um sistema bifascicular que foi posteriormente ampliado para tetrafascicular.",
      D: "O fascículo septal (ou anteromedial) não possui relevância anatômica ou clínica, sendo desconsiderado nas discussões sobre as divisões do sistema de condução."
    },
    respostaCorreta: "A",
    comentario: "Segundo Rosembaum, o sistema de condução intraventricular apresenta três divisões terminais (teoria trifascicular): ramo direito, fascículo anterossuperior e fascículo posteroinferior do ramo esquerdo. Posteriormente, foi descrito o fascículo septal, originando a teoria tetrafascicular, ainda debatida."
  },
  {
    id: 9,
    pergunta: "Em relação ao sistema de condução do coração, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O nó sinusal está localizado na parede posterolateral do átrio direito, próximo à desembocadura da veia cava superior, sendo o marcapasso dominante do coração.",
      B: "O nó AV é a única conexão elétrica normal entre átrios e ventrículos, responsável por um atraso fisiológico que permite o enchimento ventricular antes da sístole.",
      C: "O feixe de Bachmann é uma estrutura muscular não especializada que conduz preferencialmente o estímulo ao átrio esquerdo durante o ritmo sinusal.",
      D: "O ramo direito do feixe de His divide-se em dois fascículos principais: anterossuperior e posteroinferior, formando um sistema bifascicular."
    },
    respostaCorreta: "D",
    comentario: "A alternativa incorreta foi a que atribuiu ao ramo direito divisões fasciculares (anterossuperior e posteroinferior). Essa subdivisão pertence ao ramo esquerdo. O ramo direito percorre o septo até a região do músculo papilar anterior e só então se divide em ramificações finais nas fibras de Purkinje."
  },
  {
    id: 10,
    pergunta: "Em relação à influência do sistema nervoso autônomo sobre o sistema de condução cardíaco, assinale a alternativa correta:",
    alternativas: {
      A: "A estimulação simpática no nó sinusal diminui a frequência cardíaca e pode levar a bradicardia sinusal.",
      B: "A estimulação vagal no nó AV encurta o tempo de condução e reduz o período refratário.",
      C: "A estimulação simpática no nó AV encurta o tempo de condução e diminui sua refratariedade, facilitando a passagem dos impulsos.",
      D: "A atividade parassimpática aumenta a taxa de despolarização espontânea das células do nó sinusal, acelerando a frequência cardíaca."
    },
    respostaCorreta: "C",
    comentario: "O sistema nervoso autônomo modula tanto o nó sinusal quanto o nó AV. A estimulação simpática acelera o ritmo e encurta a condução no nó AV, enquanto a estimulação vagal reduz a frequência cardíaca e prolonga a condução atrioventricular."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo4ECG.length);
  return questionarioModulo4ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo4ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo4ECG.length));
}