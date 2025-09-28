// Questionário do Módulo 8 - Mestre do ECG
// Casos Clínicos e Revisão 1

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

export const questionarioModulo8ECG: Questao[] = [
  {
    id: 1,
    pergunta: "Sobre a onda P e o intervalo PR, marque a alternativa INCORRETA:",
    alternativas: {
      A: "A onda P resulta da despolarização atrial, sendo sua porção inicial correspondente ao átrio direito e a porção final ao átrio esquerdo",
      B: "O intervalo PR corresponde à soma da onda P e do segmento PR, representando o tempo do impulso desde os átrios até o início da despolarização ventricular",
      C: "O segmento PR é uma deflexão positiva após a onda P, causada pela despolarização ventricular precoce",
      D: "O atraso no nó AV é representado pelo segmento PR, que aparece como uma linha isoelétrica no ECG"
    },
    respostaCorreta: "C",
    comentario: "O segmento PR não é uma deflexão positiva, mas sim uma linha isoelétrica resultante do atraso fisiológico do impulso no nó AV antes da despolarização ventricular."
  },
  {
    id: 2,
    pergunta: "Sobre as ondas do ECG, marque a alternativa INCORRETA:",
    alternativas: {
      A: "O complexo QRS representa a despolarização ventricular e pode apresentar diferentes morfologias (mono, bi ou trifásico)",
      B: "O ponto J marca a transição entre o final do complexo QRS e o início do segmento ST",
      C: "A onda T geralmente é simétrica, com início e final lentos, e independe da polaridade do QRS",
      D: "A onda U pode ser observada em V2 e V3, especialmente em situações de bradicardia, e sua origem é incerta"
    },
    respostaCorreta: "C",
    comentario: "A onda T não é simétrica: ela é tipicamente assimétrica, com início mais lento e final mais rápido, e geralmente acompanha a polaridade do QRS."
  },
  {
    id: 3,
    pergunta: "Sobre a análise passo a passo do ECG, marque a alternativa INCORRETA:",
    alternativas: {
      A: "Antes de analisar o traçado, é essencial confirmar os dados de identificação do paciente, verificar a velocidade e calibração do eletrocardiógrafo e descartar artefatos ou troca de eletrodos",
      B: "O ritmo é considerado sinusal quando a onda P é positiva em D1, D2 e aVF, podendo ser plus-minus em V1",
      C: "O intervalo PR normal varia entre 120 e 200 ms; valores menores podem sugerir via acessória, e valores maiores podem indicar BAV de 1º grau",
      D: "O QRS com duração de até 130 ms é sempre considerado normal, independentemente da morfologia ou presença de bloqueios"
    },
    respostaCorreta: "D",
    comentario: "O QRS deve ter duração inferior a 100 ms para ser considerado normal. Valores entre 100 e 120 ms são limítrofes, e acima de 120 ms indicam distúrbios de condução ventricular."
  },
  {
    id: 4,
    pergunta: "Sobre as derivações eletrocardiográficas, marque a alternativa INCORRETA:",
    alternativas: {
      A: "As derivações dos membros (D1, D2 e D3) são chamadas bipolares, registram a diferença de potencial entre dois membros.",
      B: "As derivações aumentadas (aVR, aVL e aVF) utilizam o terminal central de Wilson como referência e representam, respectivamente, braço direito, braço esquerdo e perna esquerda",
      C: "As derivações precordiais (V1 a V6) são posicionadas no plano horizontal do tórax",
      D: "A perna direita participa da formação das derivações bipolares e aumentadas, servindo como polo positivo em D2 e aVF"
    },
    respostaCorreta: "D",
    comentario: "A perna direita não participa da formação das derivações: ela funciona apenas como eletrodo terra, garantindo estabilidade elétrica do traçado."
  },
  {
    id: 5,
    pergunta: "Sobre as características do ritmo sinusal no ECG, assinale a alternativa correta:",
    alternativas: {
      A: "O ritmo é considerado sinusal quando a onda P é negativa em D1, D2 e aVF",
      B: "O ritmo é considerado sinusal quando há uma onda P precedendo cada QRS e a onda P é positiva em D1, D2 e aVF",
      C: "O ritmo é considerado sinusal quando a onda P é totalmente positiva em V1",
      D: "O ritmo é considerado sinusal quando há ausência de ondas P visíveis e ritmo irregularmente irregular"
    },
    respostaCorreta: "B",
    comentario: "O ritmo sinusal se caracteriza pela presença de ondas P precedendo cada QRS (relação 1:1) e eixo da onda P entre -30° e +90°, sendo positiva em D1, D2 e aVF. Ondas P totalmente positivas em V1 não são esperadas (sugerem ritmo atrial ectópico) e ausência de ondas P pode indicar fibrilação atrial ou ritmos juncionais."
  },
  {
    id: 6,
    pergunta: "Na análise do ritmo cardíaco pelo ECG, qual das alternativas descreve corretamente a abordagem sistemática?",
    alternativas: {
      A: "Avaliar apenas se o QRS é estreito ou largo, ignorando a presença de ondas P",
      B: "Considerar o ritmo regular sempre que houver pelo menos duas ondas P consecutivas, independentemente da relação com o QRS",
      C: "Verificar a presença e morfologia da onda P, a relação P:QRS, a duração do QRS e a regularidade dos intervalos RR",
      D: "Definir o ritmo exclusivamente pela morfologia da onda T e pelo intervalo QT"
    },
    respostaCorreta: "C",
    comentario: "A análise do ritmo no ECG deve ser sistemática: observar a presença e morfologia da onda P, avaliar a relação P:QRS (1:1 ou não), a largura do QRS (estreito ou alargado) e a regularidade dos intervalos RR (regulares ou irregulares). Isso permite diferenciar ritmos sinusais, juncionais, ventriculares e arritmias como FA."
  },
  {
    id: 7,
    pergunta: "Sobre a análise do ritmo no ECG, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O ritmo sinusal é caracterizado por ondas P positivas em D1, D2 e aVF, cada uma precedendo um QRS, com eixo da onda P entre –30° e +90°",
      B: "A ausência de ondas P bem definidas, associada a intervalos RR irregularmente irregulares, sugere fibrilação atrial",
      C: "O flutter atrial apresenta ondas em “dente de serra” (ondas F) mais evidentes em derivações inferiores, geralmente com condução AV fixa",
      D: "A análise do ritmo no ECG pode ser feita apenas pela observação do intervalo RR, sem necessidade de avaliar ondas P ou intervalos RR"
    },
    respostaCorreta: "D",
    comentario: "A análise do ritmo é sempre multifatorial: deve-se avaliar ondas P, relação P:QRS, largura do QRS e regularidade dos intervalos RR. O intervalo RR isoladamente não define o ritmo."
  },
  {
    id: 8,
    pergunta: "Na avaliação da regularidade e origem do ritmo pelo ECG, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "Ritmos com QRS estreito e onda P visível em relação 1:1 com o QRS sugerem origem supraventricular",
      B: "Ritmos de escape juncional apresentam frequência entre 40–60 bpm, QRS geralmente estreito e ondas P que podem aparecer antes, durante ou após o QRS",
      C: "Ritmos ventriculares tendem a apresentar QRS largo (> 120 ms) e frequência de escape geralmente inferior a 40 bpm",
      D: "Todo QRS estreito e regular deve ser considerado, até prova em contrário, como taquicardia ventricular"
    },
    respostaCorreta: "D",
    comentario: "QRS estreito e regular está mais relacionado a taquicardias supraventriculares. O critério de “considerar TV até prova em contrário” aplica-se a taquicardias de QRS largo, não estreito."
  },
  {
    id: 9,
    pergunta: "Sobre a análise do ritmo no ECG, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "No ritmo sinusal, a onda P é positiva em D1, D2 e aVF",
      B: "A despolarização atrial se inicia no átrio direito, com posterior ativação do átrio esquerdo",
      C: "O ritmo atrial ectópico apresenta ondas P de morfologia diferente da sinusal",
      D: "O ritmo de escape ventricular apresenta QRS estreito (< 120 ms) e frequência entre 40–60 bpm"
    },
    respostaCorreta: "D",
    comentario: "O ritmo de escape ventricular é caracterizado por QRS largo (> 120 ms) e frequência < 40 bpm. QRS estreito com frequência entre 40–60 bpm corresponde ao ritmo de escape juncional."
  },
  {
    id: 10,
    pergunta: "Sobre o sistema de condução do coração, assinale a alternativa CORRETA:",
    alternativas: {
      A: "O nó sinusal está localizado no septo interventricular, sendo a única conexão elétrica normal entre átrios e ventrículos",
      B: "O feixe de Bachmann é uma estrutura especializada de condução, histologicamente distinta do miocárdio atrial",
      C: "O nó atrioventricular é responsável por retardar a condução elétrica, permitindo o enchimento ventricular antes da sístole ventricular",
      D: "O ramo esquerdo do feixe de His é indivisível, não apresentando subdivisões em fascículos"
    },
    respostaCorreta: "C",
    comentario: "O nó AV é a única conexão elétrica normal entre átrios e ventrículos e sua função principal é modular o impulso, garantindo o enchimento ventricular antes da contração. O nó sinusal está na parede do átrio direito, não no septo. O feixe de Bachmann não é especializado, mas sim tecido muscular comum. O ramo esquerdo se divide em fascículos anterossuperior, posteroinferior e, em parte dos casos, um fascículo septal"
  },
  {
    id: 11,
    pergunta: "Em relação às estruturas do sistema de condução cardíaco, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O nó sinusal, localizado na parede posterolateral do átrio direito, próximo à veia cava superior, é o marcapasso dominante do coração",
      B: "O nó AV está situado no ápice do triângulo de Koch e é irrigado pela artéria do nó AV, geralmente ramo da coronária direita",
      C: "O ramo direito do feixe de His percorre o septo interventricular até o ápice do ventrículo direito",
      D: "O fascículo anterossuperior do ramo esquerdo conduz o estímulo até a parede posteroinferior do ventrículo esquerdo"
    },
    respostaCorreta: "D",
    comentario: "O fascículo anterossuperior do ramo esquerdo se direciona para a região anterobasal do ventrículo esquerdo, em direção ao músculo papilar anterior e à parede anterolateral. Já o fascículo posteroinferior é que se estende em direção à parede posteroinferior do VE."
  },
  {
    id: 12,
    pergunta: "Qual deste é critério diagnóstico de SAE:",
    alternativas: {
      A: "Índice de Morris positivo: porção terminal negativa da onda P em V1 com duração > 40 ms e amplitude > 1 mm",
      B: "Onda P ≥ 2,5 mm em D2",
      C: "Onda P ≥ 120 ms em D2",
      D: "Onda P totalmente positiva em V1"
    },
    respostaCorreta: "A",
    comentario: "O diagnóstico eletrocardiográfico de sobrecarga atrial esquerda (SAE) baseia-se principalmente no índice de Morris positivo, definido pela porção terminal negativa da onda P em V1 com duração superior a 40 ms e amplitude maior que 1 mm."
  },
  {
    id: 13,
    pergunta: "Em relação às anormalidades atriais, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "No bloqueio interatrial avançado, observamos ondas P com morfologia plus-minus em D2, D3 e aVF",
      B: "Os sinais de Sodi-Pallares e de Peñaloza-Tranchesi são achados indiretos de sobrecarga atrial direita",
      C: "O índice de Morris está presente quando a porção negativa da onda P em V1 apresenta > 40 ms de duração e > 1 mm de amplitude",
      D: "A onda P com duração > 120 ms em D2 é altamente específica para o diagnóstico de sobrecarga atrial esquerda"
    },
    respostaCorreta: "D",
    comentario: "A onda P > 120 ms em D2 pode estar presente na sobrecarga atrial esquerda (SAE), mas não é um critério altamente específico para esse diagnóstico. Esse achado esta mais associado ao bloqueio interatrial (BIA)."
  },
  {
    id: 14,
    pergunta: "Em relação às sobrecargas ventriculares, assinale a alternativa INCORRETA:",
    alternativas: {
      A: "O critério de Peguero-Lo Presti é o que possui melhor acurácia para o diagnóstico de SVE",
      B: "Os critérios eletrocardiográficos de sobrecargas ventriculares possuem alta sensibilidade, porém baixa especificidade",
      C: "A SVE pode provocar alterações secundárias na repolarização, como o padrão strain",
      D: "O fenômeno de Katz-Wachtel é descrito na sobrecarga biventricular em crianças com cardiopatia congênita"
    },
    respostaCorreta: "B",
    comentario: "Na realidade, os critérios eletrocardiográficos para sobrecarga ventricular apresentam alta especificidade e baixa sensibilidade."
  },
  {
    id: 15,
    pergunta: "Em relação aos bloqueios divisionais, assinale a alternativa CORRETA:",
    alternativas: {
      A: "O BDAS cursa com desvio do eixo para a direita e R de D3 > R de D2",
      B: "O BDPI é um achado frequente, com prevalência estimada em 5 a 10% na população geral",
      C: "O BDAS é caracterizado por desvio do eixo para a esquerda, S de D3 > S de D2 e tempo de ativação ventricular em aVL > 45 ms",
      D: "O BDPI se caracteriza por desvio do eixo para a esquerda, R de D2 > R de D3 e deflexão intrínsecoide em aVR > 45 ms"
    },
    respostaCorreta: "C",
    comentario: "O BDAS apresenta desvio do eixo para a esquerda além de-45°, S de D3 maior que S de D2 e tempo de ativação ventricular em aVL > 45 ms. O BDPI, ao contrário, é raro (prevalência < 0,1%) e caracteriza-se por desvio do eixo para a direita, R de D3 > R de D2 e tempo de ativação ventricular em aVF > 45 ms."
  },
  {
    id: 16,
    pergunta: "Qual dos critérios abaixo não é utilizado para o diagnóstico de SVE?",
    alternativas: {
      A: "S em V1 + R em V5 ou V6 > 35 mm",
      B: "R em V1 > 7 mm ou relação R/S > 1 em V1",
      C: "R em aVL + S em V3 > 28 mm em homens ou > 20 mm em mulheres",
      D: "R em D1 + S em D3 > 25 mm"
    },
    respostaCorreta: "B",
    comentario: "O aumento de R em V1 (> 7 mm) ou relação R/S > 1 é um critério de sobrecarga ventricular direita (SVD), enquanto os critérios de Sokolow-Lyon, Cornell e Gubner-Ungerleider são clássicos para o diagnóstico de SVE."
  },
  {
    id: 17,
    pergunta: "Em relação aos bloqueios de ramo no eletrocardiograma, assinale a alternativa CORRETA:",
    alternativas: {
      A: "O BRD sempre causa desvio do eixo elétrico para a direita.",
      B: "O BRE cursa com QRS ≥ 120 ms, perda da onda q em derivações laterais esquerdas e ondas R alargadas ou entalhadas em D1, aVL, V5 e V6.",
      C: "O bloqueio intraventricular inespecífico ocorre em corações estruturalmente normais e não tem impacto prognóstico.",
      D: "O BRE não interfere no diagnóstico de infarto agudo, já que não altera o segmento ST."
    },
    respostaCorreta: "B",
    comentario: "O BRE é caracterizado por QRS ≥ 120 ms, ausência de ondas q em D1, V5 e V6 e ondas R entalhadas nas derivações lalterais, acompanhado de alterações secundárias da repolarização. O BRE de fato dificulta a análise do segmento ST e o diagnóstico de infarto agudo do miocárdio."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo8ECG.length);
  return questionarioModulo8ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo8ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo8ECG.length));
}
