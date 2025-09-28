// Questionário do Módulo 1 - Mestre do ECG
// Registro do ECG, ondas e Intervalos, Derivações, ECG passo-a-passo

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

export const questionarioModulo1ECG: Questao[] = [
  {
    id: 1,
    pergunta: "A onda P no eletrocardiograma representa:",
    alternativas: {
      A: "A despolarização ventricular",
      B: "A repolarização atrial",
      C: "A despolarização atrial",
      D: "A repolarização ventricular"
    },
    respostaCorreta: "C",
    comentario: "A onda P corresponde à despolarização atrial, ou seja, o processo elétrico que prepara os átrios para a contração."
  },
  {
    id: 2,
    pergunta: "O complexo QRS no ECG reflete principalmente:",
    alternativas: {
      A: "A repolarização atrial",
      B: "A despolarização ventricular",
      C: "A repolarização ventricular",
      D: "A contração atrial"
    },
    respostaCorreta: "B",
    comentario: "O complexo QRS representa a despolarização ventricular, evento que desencadeia a contração dos ventrículos."
  },
  {
    id: 3,
    pergunta: "No ECG, a repolarização ventricular é representada em sua totalidade por:",
    alternativas: {
      A: "Intervalo QT",
      B: "Onda T",
      C: "Segmento ST",
      D: "Segmento ST e onda T"
    },
    respostaCorreta: "D",
    comentario: "A repolarização ventricular completa é representada pelo intervalo QT, do início do QRS ao final da onda T."
  },
  {
    id: 4,
    pergunta: "O intervalo QT mede o tempo:",
    alternativas: {
      A: "Da despolarização atrial até a repolarização ventricular",
      B: "Do início da despolarização ventricular até o final da repolarização ventricular",
      C: "Apenas da repolarização ventricular",
      D: "Da repolarização atrial"
    },
    respostaCorreta: "B",
    comentario: "A repolarização ventricular engloba tanto o segmento ST quanto a onda T porque começa logo após o término da despolarização (ponto J) e se estende até o completo restabelecimento do potencial de repouso, representado pelo final da onda T."
  },
  {
    id: 5,
    pergunta: "O ponto J e o segmento ST no ECG correspondem respectivamente a:",
    alternativas: {
      A: "O início da onda P e a despolarização atrial",
      B: "O final do complexo QRS e o início do segmento ST, e a linha isoelétrica entre o QRS e a onda T",
      C: "O final da onda T e a repolarização atrial",
      D: "O início do intervalo QT e a despolarização atrial"
    },
    respostaCorreta: "B",
    comentario: "O ponto J marca onde termina o QRS e começa o segmento ST. O segmento ST é a linha isoelétrica entre o QRS e a onda T."
  },
  {
    id: 6,
    pergunta: "Sobre o registro eletrocardiográfico, assinale a alternativa correta:",
    alternativas: {
      A: "O eletrocardiógrafo registra diferenças de pressão cardíaca por meio de sensores torácicos, com papel correndo a 10 mm/s",
      B: "O papel do ECG registra o tempo no eixo vertical e a voltagem no eixo horizontal, com padrão de 20 mm/mV",
      C: "O ECG deve ser registrado, por padrão, na velocidade de 25 mm/s e calibração de 10 mm/mV",
      D: "Cada quadrado pequeno equivale a 200 ms no eixo horizontal e 1 mV no eixo vertical"
    },
    respostaCorreta: "C",
    comentario: "Por padrão o ECG é registrado a 25 mm/s e 10 mm/mV; o tempo esta representado no eixo horizontal e a voltagem no eixo vertical. Cada quadrado pequeno equivale a 40 ms e 0,1 mV."
  },
  {
    id: 7,
    pergunta: "Sobre a atividade elétrica cardíaca e seu registro no ECG, marque a alternativa INCORRETA:",
    alternativas: {
      A: "Em repouso, as células estão polarizadas: intracelular negativo e extracelular positivo, sem corrente",
      B: "A despolarização ocorre por influxo de Na+ e Ca2+, tornando o interior mais positivo",
      C: "A repolarização celular ocorre pelo influxo de K+, tornando o meio intracelular positivo novamente",
      D: "O ECG registra a atividade elétrica por meio das derivações, observando o fenômeno por diferentes ângulos"
    },
    respostaCorreta: "C",
    comentario: "A repolarização ocorre pelo efluxo (saída) de K+, restaurando a negatividade intracelular."
  },
  {
    id: 8,
    pergunta: "Sobre as derivações aumentadas (aVR, aVL e aVF), marque a alternativa INCORRETA:",
    alternativas: {
      A: "aVR é orientada para o braço direito (~ −150°)",
      B: "aVL é orientada para o braço esquerdo (~ −30°)",
      C: "aVF é orientada para a perna esquerda (+90°)",
      D: "aVR tem sempre polaridade positiva e representa a atividade elétrica do átrio esquerdo"
    },
    respostaCorreta: "D",
    comentario: "aVR geralmente mostra deflexões negativas e não representa especificamente o átrio esquerdo; a afirmação da letra D é incorreta."
  },
  {
    id: 9,
    pergunta: "Sobre as derivações bipolares dos membros (D1, D2 e D3), marque a alternativa INCORRETA:",
    alternativas: {
      A: "D1 registra a diferença de potencial entre o braço esquerdo (+) e o braço direito (−)",
      B: "D2 registra a diferença de potencial entre a perna esquerda (+) e o braço direito (−)",
      C: "D3 registra a diferença de potencial entre a perna esquerda (+) e o braço esquerdo (−)",
      D: "D2 registra a diferença de potencial entre a perna direita (+) e o braço esquerdo (−)"
    },
    respostaCorreta: "D",
    comentario: "A perna direita é eletrodo terra e não participa das derivações bipolares. D2 correto é perna esquerda (+) − braço direito (−)."
  },
  {
    id: 10,
    pergunta: "Sobre o posicionamento das derivações precordiais (V1 a V6), marque a alternativa CORRETA:",
    alternativas: {
      A: "V1 e V2 no 2º espaço intercostal, paraesternal direito e esquerdo respectivamente",
      B: "V3 no apêndice xifoide",
      C: "V4 no 5º espaço intercostal, linha médio-clavicular esquerda",
      D: "V6 no 5º espaço intercostal, linha axilar posterior"
    },
    respostaCorreta: "C",
    comentario: "O posicionamento correto é o seguinte: V1 no 4º espaço intercostal, à direita do esterno; V2 no 4º espaço intercostal, à esquerda do esterno; V3 entre V2 e V4; V4 no 5º espaço intercostal, na linha médio-clavicular esquerda; V5 também no 5º espaço intercostal, na linha axilar anterior; e V6 na mesma altura, porém na linha axilar média."
  },
  {
    id: 11,
    pergunta: "Sobre as derivações precordiais adicionais, marque a alternativa CORRETA:",
    alternativas: {
      A: "As derivações V3R e V4R são utilizadas na suspeita de infarto da parede lateral do ventrículo esquerdo",
      B: "As derivações V7, V8 e V9 são posicionadas no hemitórax direito e servem para investigar sobrecarga atrial",
      C: "As derivações V3R e V4R são posicionadas no hemitórax direito e auxiliam na detecção de infarto do ventrículo direito",
      D: "As derivações V7, V8 e V9 são colocadas em posição posterior e têm como principal utilidade o diagnóstico de taquicardias supraventriculares"
    },
    respostaCorreta: "C",
    comentario: "As derivações V3R e V4R são posicionadas no hemitórax direito e são fundamentais para investigar infarto do ventrículo direito. Já as derivações V7, V8 e V9 são aplicadas na parede posterior, sendo úteis na detecção de infarto da parede lateral do ventrículo esquerdo."
  },
  {
    id: 12,
    pergunta: "Sobre a análise passo a passo do ECG, marque a alternativa INCORRETA:",
    alternativas: {
      A: "Análise estruturada começa por identificação, calibração (25 mm/s e 10 mm/mV) e exclusão de artefatos",
      B: "O exame sistematizado evita foco em achados chamativos e garante leitura completa",
      C: "O intervalo PR normal é 120–200 ms; PR curto sugere via acessória, e PR longo pode indicar BAV de 1º grau",
      D: "QRS até 120 ms é sempre normal, dispensando análise de morfologia ou investigação de bloqueios"
    },
    respostaCorreta: "D",
    comentario: "QRS normal < 100 ms; 100–120 ms é limítrofe; ≥ 120 ms sugere bloqueio de ramo/distúrbio intraventricular. A análise estruturada evita esses erros."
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
  const indiceAleatorio = Math.floor(Math.random() * questionarioModulo1ECG.length);
  return questionarioModulo1ECG[indiceAleatorio];
}

// Função para obter múltiplas questões aleatórias sem repetição
export function obterQuestoesAleatorias(quantidade: number): Questao[] {
  const questoesEmbaralhadas = [...questionarioModulo1ECG].sort(() => Math.random() - 0.5);
  return questoesEmbaralhadas.slice(0, Math.min(quantidade, questionarioModulo1ECG.length));
}