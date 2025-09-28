// Questionário do Módulo 20 - Mestre do ECG
// Casos Clínicos e Revisão 4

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

export const questionarioModulo20ECG: Questao[] = [
  {
    id: 1,
    pergunta: "Sobre as anormalidades atriais, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O índice de Morris é o principal critério de sobrecarga atrial esquerda, definido por onda P em V1 com porção negativa ≥ 40 ms e ≥ 1 mm de amplitude.",
      B: "A sobrecarga atrial direita é diagnosticada pela onda P ≥ 2,5 mm em D2, D3 e aVF, ou componente positivo de V1 > 1,5 mm.",
      C: "O bloqueio interatrial avançado é definido por onda P ≥ 120 ms em D2, D3 e aVF, com morfologia plus-minus.",
      D: "A onda P ≥ 120 ms em D2, D3 e aVF é um critério específico e exclusivos de sobrecarga atrial esquerda."
    },
    respostaCorreta: "D",
    comentario: "A onda P ≥ 120 ms em derivações inferiores não é exclusiva de sobrecarga atrial esquerda e pode indicar bloqueio interatrial. O diagnóstico de SAE deve considerar o índice de Morris, que é mais específico."
  },
  {
    id: 2,
    pergunta: "Sobre os distúrbios de condução intraventriculares, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O bloqueio de ramo direito é caracterizado por QRS ≥ 120 ms, morfologia rsR’ em V1-V2 e onda S empastada em D1 e V6.",
      B: "O bloqueio de ramo esquerdo clássico exige QRS ≥ 120 ms, ausência de ondas q em D1, V5 e V6 e onda R entalhada ou empastada em V5-V6.",
      C: "O bloqueio divisional anterossuperior cursa com desvio do eixo para a esquerda (-45° a -90°) e morfologia qR em D1 e aVL.",
      D: "O bloqueio divisional posteroinferior é comum e corresponde a desvio do eixo elétrico entre 0° e -90°."
    },
    respostaCorreta: "D",
    comentario: "O bloqueio divisional posteroinferior é raro e caracteriza-se por desvio do eixo para a direita (90° a 180°), com padrão rS em D1-aVL e qR em D2-D3-aVF."
  },
  {
    id: 3,
    pergunta: "Sobre as sobrecargas ventriculares no ECG, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "A sobrecarga ventricular esquerda pode ser diagnosticada pelos critérios de Sokolow-Lyon (S em V1 + R em V5/V6 > 35 mm) ou Cornell (S de V3 + R de aVL > 28 mm em homens e > 20 mm em mulheres).",
      B: "O padrão de strain ventricular esquerdo é definido por infradesnivelamento de ST com onda T negativa e simétrica em D1, aVL, V5 e V6.",
      C: "A sobrecarga ventricular direita pode ser sugerida por R em V1 > 7 mm ou eixo elétrico desviado para a direita (> +110°).",
      D: "O critério de Peguero-Lo Presti pode ser utilizado para diagnostico de sobrecarga ventricular direita."
    },
    respostaCorreta: "D",
    comentario: "O critério de Peguero-Lo Presti é utilizado no diagnóstico de sobrecraga ventricular esquerda."
  },
  {
    id: 4,
    pergunta: "Sobre os sinais eletrocardiográficos da oclusão coronária aguda, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O supradesnivelamento de ST ≥ 1 mm em duas derivações contíguas (ou valores específicos em V2–V3 conforme sexo e idade) é critério clássico para OCA.",
      B: "A presença de ondas Q patológicas em duas derivações contíguas confirma o diagnóstico de OCA.",
      C: "O infradesnivelamento recíproco do ST em derivações opostas é altamente específico para OCA.",
      D: "O diagnóstico de OCA envolve outros sinais além do supradesnivelamento de ST, como os padrões de de Winter, Aslanger, divergência precordial, entre outros."
    },
    respostaCorreta: "B",
    comentario: "Ondas Q patológicas indicam necrose ou fibrose e podem surgir horas após o início do evento, mas não confirmam, sozinhas, OCA."
  },
  {
    id: 5,
    pergunta: "Em relação ao diagnóstico diferencial do supradesnivelamento do segmento ST, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "A pericardite aguda cursa com supradesnivelamento difuso, infradesnivelamento do PR e sinal de Spodick.",
      B: "A repolarização precoce apresenta supradesnivelamento estável, ondas T positivas de grande amplitude e entalhe (notch) no final do QRS.",
      C: "O aneurisma ventricular esquerdo apresenta supradesnivelamento persistente associado a ondas Q patológicas.",
      D: "O supradesnivelamento com morfologia côncava é um critério confiável para excluir OCA."
    },
    respostaCorreta: "D",
    comentario: "A morfologia côncava do ST não é suficiente para descartar OCA. Estudos mostram que até 40% dos infartos da DA podem ter supra côncavo. O diagnóstico deve considerar o contexto clínico, a evolução temporal e sinais recíprocos."
  },
  {
    id: 6,
    pergunta: "Sobre as alterações da onda T no contexto de isquemia, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "Ondas T hiperagudas são largas, simétricas e de grande amplitude, surgindo minutos após a OCA.",
      B: "A inversão da onda T pós-isquêmica ocorre após a reperfusão ou nas fases evolutivas do infarto.",
      C: "Onda T “plus-minus” ou bifásica em V2-V3 é típica do padrão de Wellens, associado à suboclusão da DA proximal.",
      D: "Na hipercalemia, as ondas T se tornam achatadas e com base larga."
    },
    respostaCorreta: "D",
    comentario: "Na hipercalemia, as ondas T são apiculadas, estreitas e pontiagudas — não achatadas."
  },
  {
    id: 7,
    pergunta: "Sobre as bradiarritmias, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O BAV de 1º grau se caracteriza por intervalo PR > 200 ms, geralmente benigno.",
      B: "O BAV de 2º grau Mobitz II ocorre frequentemente ao nível do nó AV e raramente progride para BAVT.",
      C: "A disfunção do nó sinusal pode se manifestar como bradicardia sinusal, bloqueio sinoatrial, pausas sinusais e síndrome bradi-taqui.",
      D: "A DNS pode ser causada tanto por fatores intrínsecos (fibrose degenerativa, doença de Chagas, amiloidose) quanto extrínsecos (fármacos, distúrbios eletrolíticos, hipotermia)."
    },
    respostaCorreta: "B",
    comentario: "O Mobitz II ocorre tipicamente abaixo do nó AV (His ou infra-His) e tem pior prognóstico, frequentemente evoluindo para BAVT."
  },
  {
    id: 8,
    pergunta: "Sobre o diagnóstico diferencial das taquicardias supraventriculares, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "A FA apresenta ritmo irregularmente irregular, ausência de ondas P e presença de ondas f.",
      B: "O flutter atrial típico apresenta ondas F em “dente de serra” nas derivações inferiores.",
      C: "A TRN típica pode cursar com onda P retrógrada, visível ao final do QRS como pseudo-r’ em V1 ou pseudo-s em derivações inferiores.",
      D: "A taquicardia juncional apresenta sempre ondas P visíveis antes de cada QRS."
    },
    respostaCorreta: "D",
    comentario: "Na taquicardia juncional, as ondas P geralmente estão ausentes, retrógradas ou simultâneas ao QRS, e não claramente visíveis antes dele."
  },
  {
    id: 9,
    pergunta: "Sobre as manifestações eletrocardiográficas da hipotermia, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "A presença de ondas J (Osborn) é característica, mas não exclusiva da hipotermia.",
      B: "Pode ocorrer prolongamento dos intervalos PR, QRS e QTc.",
      C: "Bradicardia sinusal é um dos achados mais comuns, principalmente em graus moderados ou graves de hipotermia.",
      D: "As ondas J têm implicações prognósticas graves e indicam  evolução para fibrilação ventricular."
    },
    respostaCorreta: "D",
    comentario: "As ondas J de Osborn são características da hipotermia, mas não têm implicação prognóstica por si só. O risco arrítmico está mais relacionado ao grau da hipotermia."
  },
  {
    id: 10,
    pergunta: "Sobre o fenômeno de Ashman, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "Ocorre após um intervalo RR longo seguido de intervalo RR curto, gerando condução aberrante.",
      B: "A morfologia aberrante é mais comum em padrão de bloqueio de ramo direito, mas pode também ser de ramo esquerdo.",
      C: "Pode ser confundido com extrassístoles ventriculares.",
      D: "Indica doença do sistema de condução."
    },
    respostaCorreta: "D",
    comentario: "O Ashman não resulta de lesão estrutural do sistema de condução, mas sim de uma aberrância funcional na condução intraventricular. Ele ocorre quando um batimento com intervalo RR longo é seguido de um batimento com intervalo RR curto, levando a um período refratário relativo em que o estímulo é conduzido de forma aberrante, frequentemente simulando um bloqueio de ramo direito."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo20ECG.length);
  return questionarioModulo20ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo20ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo20ECG.length));
}
