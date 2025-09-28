// Questionário do Módulo 9 - Mestre do ECG
// Síndrome Coronária Aguda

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

export const questionarioModulo9ECG: Questao[] = [
  {
    id: 1,
    pergunta: "Em relação ao novo paradigma OCA–NOCA, assinale a alternativa CORRETA:",
    alternativas: {
      A: "OCA só deve ser diagnosticada quando há supradesnivelamento típico do segmento ST.",
      B: "NOCA corresponde a pacientes com artéria totalmente ocluída, mas com circulação colateral preservada.",
      C: "OCA refere-se a pacientes com oclusão total ou quase total de uma artéria coronária, exigindo reperfusão imediata.",
      D: "O paradigma OCA–NOCA se baseia apenas em critérios eletrocardiográficos, sem levar em conta a fisiopatologia coronária."
    },
    respostaCorreta: "C",
    comentario: "OCA define-se pela presença de oclusão total ou quase total de uma artéria coronária com colaterais insuficientes, situação que demanda reperfusão imediata. Já NOCA se refere à ausência de oclusão significativa."
  },
  {
    id: 2,
    pergunta: "Em relação aos critérios eletrocardiográficos de OCA (Oclusão Coronária Aguda), assinale a alternativa CORRETA:",
    alternativas: {
      A: "Apenas o supradesnivelamento convexo do segmento ST pode indicar OCA.",
      B: "OCA pode se manifestar por sinais sutis, como infradesnivelamento isolado em aVL ou padrão de Aslanger.",
      C: "OCA só deve ser considerada quando houver onda Q patológica instalada.",
      D: "O diagnóstico de OCA independe do ECG e baseia-se exclusivamente em marcadores laboratoriais."
    },
    respostaCorreta: "B",
    comentario: "O diagnóstico de OCA vai além do supradesnivelamento típico. Existem mais de 10 sinais eletrocardiográficos de OCA descritos na literatura médica."
  },
  {
    id: 3,
    pergunta: "Em relação à acurácia do supradesnivelamento do segmento ST no diagnóstico de OCA, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O supradesnivelamento do ST possui alta especificidade  para o diagnóstico de OCA, mas sensibilidade limitada.",
      B: "A ausência de supradesnivelamento do ST exclui a possibilidade de OCA.",
      C: "A abordagem OCA-NOCA aumenta a sensibilidade do diagnóstico de oclusões coronárias em relação ao paradigma \"com supra/sem supra\".",
      D: "O supradesnivelamento de ST não deve ser o único sinal pesquisado para diagnosticar OCA."
    },
    respostaCorreta: "B",
    comentario: "A ausência de supradesnivelamento do ST não exclui OCA. Já foi demosntrado que a oclusão coronária pode ocorrer mesmo sem supradesnivelamento clássico, reforçando a necessidade da abordagem OCA-NOCA."
  },
  {
    id: 4,
    pergunta: "Sobre a evolução eletrocardiográfica clássica da OCA, assinale a alternativa CORRETA:",
    alternativas: {
      A: "As ondas Q patológicas surgem geralmente apenas após 72 horas do início do infarto.",
      B: "As ondas T hiperagudas são alterações  aparecem geralmente após o supradesnivelamento de ST.",
      C: "A resolução do supradesnivelamento do ST pode indicar reperfusão bem-sucedida.",
      D: "A inversão das ondas T é sempre transitória e nunca persiste por mais de 48 horas."
    },
    respostaCorreta: "C",
    comentario: "A resolução do supradesnivelamento do ST é um marco da recuperação miocárdica e pode indicar reperfusão bem-sucedida. Ondas T hiperagudas são precoces, ondas Q podem surgir já nas primeiras horas e as inversões de T podem durar dias ou semanas."
  },
  {
    id: 5,
    pergunta: "Em relação à anatomia coronária, assinale a alternativa CORRETA:",
    alternativas: {
      A: "A artéria coronária direita origina-se do seio coronário esquerdo.",
      B: "A artéria descendente anterior irriga os dois terços posteriores do septo interventricular.",
      C: "A artéria circunflexa dá origem a ramos marginais obtusos que suprem a parede lateral do ventrículo esquerdo.",
      D: "O ramo do nó sinusal origina-se exclusivamente da artéria coronária direita."
    },
    respostaCorreta: "C",
    comentario: "A artéria circunflexa origina ramos marginais obtusos que suprem a parede lateral do ventrículo esquerdo. Já a DA irriga os dois terços anteriores do septo, a CD surge do seio direito, e o ramo do nó sinusal pode vir da CD (60%) ou da CX (40%)."
  },
  {
    id: 6,
    pergunta: "Sobre a irrigação do sistema de condução, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O nó sinusal é irrigado pela artéria coronária direita em cerca de 60% dos casos.",
      B: "O nó AV é suprido pela artéria coronária direita em 90% dos casos.",
      C: "O ramo direito e a divisão anterossuperior do ramo esquerdo recebem suprimento dos ramos septais da artéria descendente anterior.",
      D: "O tronco do ramo esquerdo do feixe de His recebe suprimento exclusivamente da artéria circunflexa."
    },
    respostaCorreta: "D",
    comentario: "O tronco do ramo esquerdo do feixe de His recebe dupla irrigação, proveniente da descendente anterior e da coronária direita."
  },
  {
    id: 7,
    pergunta: "O sinal clássico de isquemia transmural é:",
    alternativas: {
      A: "O infradesnivelamento do sgemento ST.",
      B: "O supradesnivalemento do segmento ST.",
      C: "A onda Q patológica.",
      D: "A onda T negativa."
    },
    respostaCorreta: "B",
    comentario: "O sinal clássico de insquemia transmural é o supradesnivelamento do segmento ST."
  },
  {
    id: 8,
    pergunta: "Em relação à correlação entre o padrão eletrocardiográfico e a topografia do infarto, assinale a alternativa CORRETA:",
    alternativas: {
      A: "Ondas Q em D2, D3 e aVF correspondem a fibrose da parede lateral, geralmente associado àoclusão da artéria circunflexa.",
      B: "O padrão de Q em V1-V2 até V3-V6, D1 e aVL indica fibrose anterior extensa, provocada pela oclusão do terço proximal da artéria descendente anterior.",
      C: "O padrão de QS ou QR em aVL e D1, corresponde a fibrose da parede inferolateral.",
      D: "Ondas Q em V1-V2 isoladas representam fibrose da parede anterior média."
    },
    respostaCorreta: "B",
    comentario: "O padrão de ondas Q em V1-V2 até V3-V6, D1 e aVL caracteriza fibrose da parede anterior extensa, geralmente por oclusão proximal da DA. Já Q em V1-V2 isoladas correspondem a fibrose septal, e Q em aVL, D1 e V2 indica fibrose da parede anterior média."
  },
  {
    id: 9,
    pergunta: "Sobre a classificação atual da localização do infarto do miocárdio, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "A onda R alta em V1-V2, antes atribuída a infarto de parede posterior, é hoje reconhecida como marcador de fibrose da parede lateral.",
      B: "Ondas Q em D1, aVL e V2, indicam infarto da parede anterior média, irrigada pelo primeiro ramo diagonal da DA.",
      C: "O termo \"parede posterior\" não é mais recomendado.",
      D: "A presença de QS em V1 a V6 continua sendo interpretada como infarto anterosseptal."
    },
    respostaCorreta: "D",
    comentario: "A terminologia atual substituiu o termo “anterosseptal” por “anteroapical” quando há QS em V1-V2 até V3-V6. O termo “parede posterior” também foi abandonado."
  },
  {
    id: 10,
    pergunta: "Em relação ao supradesnivelamento do segmento ST assinale a alternativa INCORRETA:",
    alternativas: {
      A: "A morfologia convexa ou retificada do segmento ST apresenta alta especificidade para o diagnóstico de infarto agudo do miocárdio.",
      B: "A morfologia côncava do ST, conhecida como “supra feliz”, é sempre um marcador de condições benignas e exclui OCA.",
      C: "A presença de infradesnivelamento recíproco do ST em derivações opostas aumenta a especificidade para o diagnóstico de OCA.",
      D: "Durante a evolução de um infarto, a morfologia do ST pode mudar de côncava para retificada ou convexa, refletindo a progressão da isquemia."
    },
    respostaCorreta: "B",
    comentario: "O mito de que o supradesnivelamento côncavo (“supra feliz”) indica apenas causas benignas não é sustentado pelas evidências. Estudos mostram que essa morfologia pode estar presente em até 40% dos pacientes com OCA, incluindo infartos extensos."
  },
  {
    id: 11,
    pergunta: "De acordo com as diretrizes atuais e os avanços recentes no diagnóstico eletrocardiográfico do infarto agudo do miocárdio, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O supradesnivelamento isquêmico do segmento ST é definido quando há elevação do ponto J em pelo menos duas derivações contíguas, respeitando os pontos de corte de acordo com sexo, idade e derivação.",
      B: "O supradesnivelamento sutil, entre 0,1 e 1 mm, não preenche os critérios clássicos de IAMCSST, mas pode estar associado a OCA, principalmente em infartos inferiores e laterais.",
      C: "O padrão de Aslanger pode indicar infarto inferior por oclusão da CX e caracteriza-se por supra apenas em D3, não obedecendo a regra de supra em 2 derivações contíguas conforme as diretrizes atuais.",
      D: "A ausência de supradesnivelamento do segmento ST em duas derivações contíguas exclui de forma confiável o diagnóstico de OCA."
    },
    respostaCorreta: "D",
    comentario: "A ausência de supradesnivelamento clássico não exclui OCA, já que muitos casos podem se manifestar com supradesnivelamento sutil ou padrões atípicos, como o padrão de Aslanger. Esses achados reforçam a importância da abordagem OCA-NOCA."
  },
  {
    id: 12,
    pergunta: "Em relação a topografia do infarto no ECG, assinale a alternativa CORRETA:",
    alternativas: {
      A: "O infarto da parede anterior extensa é caracterizado por ondas Q em D1, aVL, V5–V6.",
      B: "O infarto da parede lateral manifesta-se por ondas Q em D2, D3 e aVF.",
      C: "O infarto da parede inferior é evidenciado por ondas Q em D2, D3 e aVF.",
      D: "O infarto da parede anterior média é definido por ondas Q em V1–V3."
    },
    respostaCorreta: "C",
    comentario: "O infarto da parede inferior cursa com alterações em D2, D3 e aVF, geralmente relacionado à oclusão da coronária direita (mais comum) ou da circunflexa. O infarto anterior extenso envolve V1–V6, D1 e aVL, por oclusão proximal da DA; o lateral é visto em D1, aVL, V5–V6, por oclusão da CX; e o anterior médio é mais bem caracterizado por ondas Q em D1, aVL e V2, associado ao primeiro ramo diagonal da DA."
  },
  {
    id: 13,
    pergunta: "Sobre o “sinal da bandeira da África do Sul” assinale a alternativa CORRETA:",
    alternativas: {
      A: "Indica oclusão da artéria circunflexa.",
      B: "Representa a associação de supradesnivelamento de ST em D1, aVL e V2 com infradesnivelamento na parede inferior, mais evidente em D3.",
      C: "É observado quando há supradesnivelamento de ST em D2, D3, aVF, V5-V6.",
      D: "Indica envolvimento isolado da parede lateral."
    },
    respostaCorreta: "B",
    comentario: "O sinal da bandeira da África do Sul corresponde à presença de supradesnivelamento em D1, aVL e V2 (território da parede anterior média) associado a infradesnivelamento inferior, predominante em D3. O padrão, além de ser útil no ensino, tem valor diagnóstico para o infarto da parede anterior média, geralmente associado à oclusão do primeiro ramo diagonal da DA."
  },
  {
    id: 14,
    pergunta: "Um homem de 58 anos, hipertenso, chega ao pronto-socorro com dor torácica intensa há 2 horas. O ECG mostra supradesnivelamento do segmento ST em D2, D3 e aVF, associado a infradesnivelamento recíproco em D1 e aVL. Qual é o diagnóstico mais provável?",
    alternativas: {
      A: "Infarto da parede anterior por oclusão da DA proximal.",
      B: "Infarto da parede inferior por provável oclusão da artéria coronária direita.",
      C: "Infarto lateral por oclusão da artéria circunflexa.",
      D: "Infarto da parede inferior por provável oclusão da artéria circunflexa."
    },
    respostaCorreta: "B",
    comentario: "O supradesnivelamento em D2, D3 e aVF é característico de infarto inferior, frequentemente relacionado à oclusão da artéria coronária direita, especialmente quando há infradesnivelamento recíproco em D1 e aVL."
  },
  {
    id: 15,
    pergunta: "Paciente de 62 anos apresenta dor torácica e o ECG mostra infradesnivelamento de ST em V1 a V3. Qual é a melhor conduta?",
    alternativas: {
      A: "Solicitar derivações V7 a V9.",
      B: "Solicitar V3R e V4R.",
      C: "Repetir o ECG em 6 horas.",
      D: "Diagnosticar IAMSSST."
    },
    respostaCorreta: "A",
    comentario: "O infradesnivelamento de V1 a V3 pode representar a “imagem em espelho” de um supradesnivelamento lateral. Por isso, é obrigatório registrar as derivações V7–V9 para confirmar ou excluir infarto da parede lateral por oclusão da CX."
  },
  {
    id: 16,
    pergunta: "Em pacientes com infarto inferior, qual achado deve levantar suspeita de acometimento do ventrículo direito?",
    alternativas: {
      A: "Supradesnivelamento ≥ 0,5 mm em V3R e V4R.",
      B: "Inversão de onda T em V5-V6.",
      C: "Supradesnivelamento em V3 > V1.",
      D: "Infradesnivelamento em V1-V3."
    },
    respostaCorreta: "A",
    comentario: "O infarto de VD deveria ser investigado em todo paciente com infarto inferior. A confirmação é feita com supradesnivelamento ≥ 0,5 mm em V3R e V4R."
  },
  {
    id: 17,
    pergunta: "O chamado “sinal de de Winter” está associado a qual condição?",
    alternativas: {
      A: "Infarto anterior extenso por oclusão proximal da artéria descendente anterior.",
      B: "Infarto inferior por oclusão da coronária direita.",
      C: "Infarto lateral por oclusão da artéria circunflexa.",
      D: "Pericardite aguda."
    },
    respostaCorreta: "A",
    comentario: "O sinal de de Winter é caracterizado por ondas T apiculadas e simétricas em V1-V6, associadas a infradesnivelamento do ST, e indica oclusão proximal da DA."
  },
  {
    id: 18,
    pergunta: "Qual é a utilidade da fórmula de 4 variáveis?",
    alternativas: {
      A: "Diagnosticar infarto da parede inferior.",
      B: "Diferenciar infarto da parede anterior do supradesnivelamento normal de V2 e V3.",
      C: "Diferenciar infarto de pericardite aguda.",
      D: "Diagnosticar síndrome de Takotsubo"
    },
    respostaCorreta: "B",
    comentario: "A fórmula de 4 variáveis é especialmente útil para diferenciar OCA de causas não isquêmicas de supradesnivelamento na parede anterior."
  },
  {
    id: 19,
    pergunta: "Um paciente de 68 anos chega à emergência com dor torácica intensa há 2 horas. O ECG mostra BRE. Qual das alternativas abaixo é a mais adequada em relação ao diagnóstico de infarto nesse contexto?",
    alternativas: {
      A: "O diagnóstico de infarto com supra pode ser descartado, já que o BRE explica o quadro clínico.",
      B: "O BRE não interfere na análise do segmento ST, portanto os critérios habituais de supra de ST podem ser aplicados normalmente.",
      C: "O diagnóstico de OCA deve ser considerado utilizando critérios específicos, como os critérios de Sgarbossa modificados ou algoritmo de Barcelona.",
      D: "A presença de BRE novo ou presumivelmente novo é, por si só, equivalente a infarto com supra."
    },
    respostaCorreta: "C",
    comentario: "O BRE mascara alterações típicas de isquemia no ECG, dificultando o diagnóstico de IAM. Por isso, critérios específicos, como os de Sgarbossa modificado ou algortimo de Barcelona, devem ser aplicados. Atualmente, as diretrizes não consideram o BRE novo isoladamente como equivalente de infarto."
  },
  {
    id: 20,
    pergunta: "Em relação ao padrão de Wellens, assinale a alternativa CORRETA:",
    alternativas: {
      A: "Caracteriza-se por supradesnivelamento do segmento ST em V2-V3, associado a ondas Q patológicas.",
      B: "É um achado transitório, geralmente observado apenas durante episódios de dor torácica intensa.",
      C: "Está associado a estenose crítica da artéria descendente anterior proximal, mesmo na ausência de supradesnivelamento de ST.",
      D: "Representa um padrão benigno, sem risco aumentado de infarto extenso da parede anterior."
    },
    respostaCorreta: "C",
    comentario: "O padrão de Wellens é caracterizado por ondas T bifásicas ou profundamente invertidas em V2-V3, sem supradesnivelamento de ST. Ele indica estenose crítica da artéria descendente anterior proximal e representa risco iminente de infarto extenso da parede anterior se não tratado adequadamente."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo9ECG.length);
  return questionarioModulo9ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo9ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo9ECG.length));
}
