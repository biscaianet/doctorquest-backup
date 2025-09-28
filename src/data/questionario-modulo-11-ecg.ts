// Questionário do Módulo 11 - Mestre do ECG
// Casos Clínicos e Revisão 2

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

export const questionarioModulo11ECG: Questao[] = [
  {
    id: 1,
    pergunta: "Em relação à topografia do infarto com base na ressonância magnética, o infarto anteroapical produz ondas Q nas derivações:",
    alternativas: {
      A: "D1 e aVL, e às vezes V2.",
      B: "D2, D3 e aVF.",
      C: "V1-V2 até V4-V6, D1 e aVL.",
      D: "V1-V2 até V4-V6."
    },
    respostaCorreta: "D",
    comentario: "O padrão de ondas Q em V1-V2 até V4-V6 é observado no infarto da parede anteroapical por oclusão da artéria descendente anterior distal ao primeiro ramo diagonal."
  },
  {
    id: 2,
    pergunta: "Após uma oclusão coronária aguda, uma série de alterações eletrocardiográficas pode ser observada de maneira cronológica. Em relação a estes achados, assinale a alternativa INCORRETA.",
    alternativas: {
      A: "A primeira alteração que ocorre após a oclusão coronária aguda é o surgimento de uma onda T ampla, positiva, simétrica e de base larga.",
      B: "O supradesnivelamento do segmento ST geralmete surge minutos após a oclusão coronária aguda.",
      C: "A onda Q patológica pode surgir precocemente e tal achado pode estar relacionado a isquemia do sistema de condução ao invés de um infarto irreversível. Ela poderá se resolver após a reperfusão em tempo apropriado.",
      D: "A presença de onda T negativa e simétrica se relaciona a presença de isquemia em curso e seu achado deve levar a suspeita de infarto sem supra."
    },
    respostaCorreta: "D",
    comentario: "Onda T negativa é uma alteração tardia na evolução do infarto e indica reperfusão."
  },
  {
    id: 3,
    pergunta: "Sobre o supradesnivelamento do segmento ST no contexto do eletrocardiograma, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "Os critérios das diretrizes atuais definem o supradesnivelamento isquêmico como uma elevação do ponto J em pelo menos duas derivações contíguas, com valores de corte específicos: ≥ 2,5 mm em homens < 40 anos, ≥ 2 mm em homens ≥ 40 anos, ≥ 1,5 mm em mulheres em V2–V3, e ≥ 1 mm nas demais derivações.",
      B: "A morfologia convexa ou retificada do ST possui alta especificidade para OCA, enquanto a morfologia côncava, embora menos específica, pode estar presente em até 40% dos pacientes com infarto por DA.",
      C: "O infradesnivelamento recíproco do ST, observado em derivações opostas, é altamente específico para IAM e está presente em até 80% dos casos de OCA com supra de ST.",
      D: "O supradesnivelamento do segmento ST apresenta elevada sensibilidade para o diagnóstico de OCA, identificando a maioria dos casos."
    },
    respostaCorreta: "D",
    comentario: "Embora o supradesnivelamento do ST seja altamente específico para OCA (≈ 96%), sua sensibilidade é limitada, em torno de 40%. Isso significa que muitos pacientes com OCA não apresentam o clássico \"supra de ST\", o que motivou a transição do paradigma IAMCSST/IAMSSST para OCA/NOCA, considerando também outros sinais eletrocardiográficos."
  },
  {
    id: 4,
    pergunta: "Em relação à anatomia coronária e sua irrigação, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "A artéria descendente anterior (DA) irriga os dois terços anteriores do septo interventricular por meio dos ramos septais.",
      B: "A artéria circunflexa (CX) origina os ramos marginais obtusos, responsáveis pela irrigação da parede lateral do ventrículo esquerdo.",
      C: "O nó sinusal é irrigado exclusivamente pela artéria coronária direita, sendo este achado constante em todos os corações normais.",
      D: "A dominância coronária é definida pela origem da artéria descendente posterior: na maioria dos casos (≈ 85%) ela nasce da coronária direita, configurando dominância direita."
    },
    respostaCorreta: "C",
    comentario: "O nó sinusal não é irrigado exclusivamente pela coronária direita. Em cerca de 60% dos casos ele recebe suprimento da coronária direita, mas em aproximadamente 40% a irrigação vem da circunflexa."
  },
  {
    id: 5,
    pergunta: "Entre os padrões morfológicos de supradesnivelamento do segmento ST descritos na literatura, qual das alternativas abaixo corresponde a um padrão de alto risco?",
    alternativas: {
      A: "Supra com morfologia convexa.",
      B: "Supra com morfologia côncava (\"supra feliz\").",
      C: "Sinal da barbatana de tubarão.",
      D: "Supradesnivelamento sutil."
    },
    respostaCorreta: "C",
    comentario: "Entre os padrões morfológicos de alto risco do supradesnivelamento de ST estão o supra em lápide e o sinal da barbatana de tubarão. Ambos se associam a infartos extensos, alto risco de fibrilação ventricular, choque cardiogênico e mortalidade precoce."
  },
  {
    id: 6,
    pergunta: "São sinais de OCA, EXCETO:",
    alternativas: {
      A: "Padrão de \"de Winter\".",
      B: "Infradesnivelamento difuso com supradesnivelamento de aVR.",
      C: "Sinal da bandeira da África do Sul.",
      D: "Padrão de supradesnivelamento do segmento ST em lápide."
    },
    respostaCorreta: "B",
    comentario: "O infradesnivelamento difuso com supradesnivelamento de aVR, que não representa sinal típico de OCA, mas sim padrão de isquemia subendocárdica global."
  },
  {
    id: 7,
    pergunta: "O padrão de infra de ST de 1 a 3 mm de V1 a V6 acompanhado de uma onda T alta, positiva e simétrica é característico de qual sinal?",
    alternativas: {
      A: "Padrão de \"de Winter\".",
      B: "Padrão de Aslanger.",
      C: "Distorção terminal do QRS.",
      D: "Divergência precordial."
    },
    respostaCorreta: "A",
    comentario: "Os achados se referem ao padrão de \"de Winter\"."
  },
  {
    id: 8,
    pergunta: "O padrão de supra de ST em D3, mas não em outras derivações inferiores, associado a infra de ST de V4 a V6 e ponto J em V1 mais elevado que em V2 é característico de qual sinal?",
    alternativas: {
      A: "Padrão de \"de Winter\".",
      B: "Padrão de Aslanger.",
      C: "Distorção terminal do QRS.",
      D: "Divergência precordial."
    },
    respostaCorreta: "B",
    comentario: "Os achados se referem ao padrão de Aslanger."
  },
  {
    id: 9,
    pergunta: "A ausência de uma onda S que cruza a linha de base para baixo e ausência de onda J nas derivações V2 ou V3 é característico de qual sinal?",
    alternativas: {
      A: "Padrão de \"de Winter\".",
      B: "Padrão de Aslanger.",
      C: "Distorção terminal do QRS.",
      D: "Divergência precordial."
    },
    respostaCorreta: "C",
    comentario: "Os achados se referem ao padrão de distorção terminal do QRS em V2 e V3."
  },
  {
    id: 10,
    pergunta: "O padrão de supra de ST em V1 e V2 associado a infra de ST em V5 e V6 é característico de qual sinal?",
    alternativas: {
      A: "Padrão de \"de Winter\".",
      B: "Padrão de Aslanger.",
      C: "Distorção terminal do QRS.",
      D: "Divergência precordial."
    },
    respostaCorreta: "D",
    comentario: "Os achados se referem ao padrão de divergência precordial."
  },
  {
    id: 11,
    pergunta: "Faz parte dos critérios de Sgarbossa modificado os seguintes critérios, EXCETO:",
    alternativas: {
      A: "Elevação do ST ≥ 1 mm em concordância com o QRS.",
      B: "Razão das amplitudes ST/S ou ST/R em qualquer derivação ≥ 0,25.",
      C: "Elevação do ST ≥ 5 mm em discordância com o QRS em qualquer derivação.",
      D: "Depressão do ST ≥ 1 mm em V1, V2 ou V3."
    },
    respostaCorreta: "C",
    comentario: "A elevação do ST ≥ 5 mm em discordância com o QRS em qualquer derivação faz parte dos critérios originais de Sgarbossa e não dos modificados que estabeleceu uma relação entre o ST/S ou ST/R."
  },
  {
    id: 12,
    pergunta: "Sobre as características eletrocardiográficas do padrão de Wellens, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "Pode se apresentar como ondas T bifásicas em V2-V3.",
      B: "Pode se apresentar como ondas T invertidas e simétricas, maiores que 1 mm, em V2-V3.",
      C: "A especificidade do padrão de Wellens para lesão crítica na artéria descendente anterior é elevada.",
      D: "A presença de ondas Q patológicas e supradesnivelamento > 2 mm em V2-V3 é fundamental para o diagnóstico."
    },
    respostaCorreta: "D",
    comentario: "O diagnóstico do padrão de Wellens não envolve ondas Q patológicas ou supradesnivelamento acentuado de ST. Pelo contrário, o ST costuma estar isoelétrico ou discretamente alterado. O achado clássico são ondas T bifásicas ou negativas profundas em V2-V3, indicativas de estenose crítica da DA proximal."
  },
  {
    id: 13,
    pergunta: "São sinais de fibrose miocárdica, EXCETO:",
    alternativas: {
      A: "Complexos QS em V2 e V3.",
      B: "Onda Q ≥ 30 ms e ≥ 1 mm de profundidade em duas derivações contíguas.",
      C: "Dois ou mais notches nas ondas R ou S em duas derivações contíguas correspondendo a um território coronário com QRS > 120 ms.",
      D: "Ondas Q rápidas nas derivações infrolaterais."
    },
    respostaCorreta: "D",
    comentario: "Uma onda Q patológica se caracteriza por ser profunda e larga (≥ 30 ms de duração e ≥ 1 mm de profundidade em derivações contíguas), refletindo necrose ou cicatriz miocárdica. Ondas Q rápidas, ao contrário, são variações fisiológicas que podem aparecer em indivíduos normais, especialmente nas derivações inferiores e laterais, não tendo significado patológico de fibrose."
  },
  {
    id: 14,
    pergunta: "No diagnóstico diferencial entre infarto inferior causado por oclusão da coronária direita (CD) e da artéria circunflexa (CX), qual achado no ECG favorece a CD como artéria culpada?",
    alternativas: {
      A: "Supradesnivelamento de ST em D2 maior que em D3.",
      B: "Infradesnivelamento de ST em aVL mais intenso que em D1.",
      C: "Supradesnivelamento em V5 e V6.",
      D: "Infradesnivelamento em V1–V3 maior que a soma do supra inferior."
    },
    respostaCorreta: "B",
    comentario: "O infradesnivelamento em aVL mais intenso que em D1, associado ao supradesnivelamento em D3 maior que em D2, é altamente sugestivo de oclusão da coronária direita. Já o padrão com ST em D2 > D3 e supra em V5–V6 favorece a circunflexa."
  },
  {
    id: 15,
    pergunta: "Qual é a recomendação para interpretação do ECG quando há suspeita de infarto agudo do miocárdio com supra de ST na presença BRD?",
    alternativas: {
      A: "O BRD exclui diagnóstico de IAM.",
      B: "O BRD impede avaliação do segmento ST.",
      C: "Qualquer supradesnivelamento do ST fora do padrão esperado deve ser considerado indicativo de isquemia.",
      D: "Deve-se sempre aplicar os critérios de Sgarbossa modificados."
    },
    respostaCorreta: "C",
    comentario: "No BRD, a presença de supradesnivelamento do ST fora do padrão esperado deve ser considerada sugestiva de isquemia."
  },
  {
    id: 16,
    pergunta: "Qual dos achados abaixo faz parte dos sinais eletrocardiográficos de OCA?",
    alternativas: {
      A: "Onda T hiperaguda.",
      B: "Padrão de Aslanger.",
      C: "Divergência precordial.",
      D: "Todas as alternativas estão corretas."
    },
    respostaCorreta: "D",
    comentario: "Diversos sinais auxiliam no diagnóstico de OCA, mesmo na ausência de supra clássico de ST: ondas T hiperagudas, sinal de Aslanger, divergência precordial, fórmula de 4 variáveis, distorção terminal do QRS, entre outros."
  },
  {
    id: 17,
    pergunta: "A onda T hiperaguda, primeira alteração eletrocardiográfica em muitos casos de OCA, apresenta qual característica típica?",
    alternativas: {
      A: "Amplitude aumentada, base larga e simetria.",
      B: "Aspecto estreito e pontiagudo.",
      C: "Sempre acompanhada de ondas Q patológicas.",
      D: "Padrão plus-minus."
    },
    respostaCorreta: "A",
    comentario: "A onda T hiperaguda é larga, simétrica e de base ampla, sendo marcador precoce de isquemia. Difere da hipercalemia, em que as ondas T são mais estreitas e pontiagudas."
  },
  {
    id: 18,
    pergunta: "Qual alternativa representa corretamente um ponto central no diagnóstico diferencial do supradesnivelamento de ST?",
    alternativas: {
      A: "O supra côncavo exclui IAM.",
      B: "A pericardite produz supradesnivelamento de ST localizado.",
      C: "Alterações recíprocas aumentam a especificidade para OCA.",
      D: "O aneurisma de VE gera supra persistente sem ondas Q."
    },
    respostaCorreta: "C",
    comentario: "As alterações recíprocas de ST aumentam muito a especificidade para o diagnóstico de OCA e ajudam a diferenciar de causas não isquêmicas, como pericardite, repolarização precoce ou Takotsubo."
  },
  {
    id: 19,
    pergunta: "Em relação às associações de bloqueios intraventriculares, assinale a alternativa CORRETA:",
    alternativas: {
      A: "O termo bloqueio trifascicular descreve a associação de BRD + BDAS + BAV de 1º grau.",
      B: "As combinações clássicas de bloqueio bifascicular são BRD + BDAS, BRD + BDPI e BDAS + BDPI (este último manifestando-se como BRE).",
      C: "O BRD associado ao BDPI é a combinação mais comum de bloqueios na prática clínica, sendo observado em quase 1% dos pacientes.",
      D: "O BRE é um bloqueio monofascicular."
    },
    respostaCorreta: "B",
    comentario: "O bloqueio bifascicular é definido pela associação de dois fascículos comprometidos no sistema de condução, sendo as combinações possíveis: BRD + BDAS, BRD + BDPI ou BDAS + BDPI (que se expressa como BRE). O BRD + BDAS é a forma mais comum, enquanto o BRD + BDPI é raro e indica doença extensa do sistema de condução."
  },
  {
    id: 20,
    pergunta: "Em relação ao bloqueio de ramo mascarado, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "Indica doença difusa do sistema de condução intraventricular.",
      B: "É mais frequentemente observado em pacientes idosos e com doença cardíaca estrutural significativa.",
      C: "A ausência de ondas S em D1 e aVL ocorre porque as forças vetoriais finais do BRD se anulam pelas forças desviadas à esquerda.",
      D: "Tem prognóstico geralmente benigno."
    },
    respostaCorreta: "D",
    comentario: "O bloqueio de ramo mascarado não é uma condição benigna: está associado a maior mortalidade e incidência de BAVT."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo11ECG.length);
  return questionarioModulo11ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo11ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo11ECG.length));
}