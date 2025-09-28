import { Course } from '@/types/course'
import { additionalModules } from './ecg-course-modules'
import { additionalModules2 } from './ecg-course-modules-2'

export const ecgCourse: Course = {
  id: 'mestre-do-ecg',
  title: 'Mestre do ECG',
  description: 'Curso completo de eletrocardiografia prática para profissionais de saúde. Aprenda a interpretar ECG de forma sistemática e precisa.',
  thumbnail: '/images/courses/ecg-thumbnail.jpg',
  instructor: 'Dr. Expert ECG',
  duration: '40 horas',
  level: 'intermediate',
  isPublished: true,
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
  modules: [
    {
      id: 'modulo-1',
      courseId: 'mestre-do-ecg',
      title: 'Módulo 1 – Introdução ao Mestre do ECG',
      description: 'Fundamentos básicos do eletrocardiograma',
      order: 1,
      lessons: [
        {
          id: 'm1l1',
          moduleId: 'modulo-1',
          title: 'Bem-vindo ao Mestre do ECG',
          type: 'video',
          order: 1,
          duration: '10 min',
          content: {
            description: 'Introdução ao curso e metodologia de ensino'
          }
        },
        {
          id: 'm1l2',
          moduleId: 'modulo-1',
          title: 'Como se tornar um mestre do ECG',
          type: 'video',
          order: 2,
          duration: '15 min',
          content: {
            description: 'Estratégias para dominar a interpretação de ECG'
          }
        },
        {
          id: 'm1l3',
          moduleId: 'modulo-1',
          title: 'Como utilizar o ECG no contexto da MBE',
          type: 'video',
          order: 3,
          duration: '20 min',
          content: {
            description: 'Medicina baseada em evidências aplicada ao ECG'
          }
        },
        {
          id: 'm1l4',
          moduleId: 'modulo-1',
          title: 'O início de tudo: como é feito o registro do ECG',
          type: 'video',
          order: 4,
          duration: '25 min',
          content: {
            description: 'Fundamentos técnicos do registro eletrocardiográfico'
          }
        },
        {
          id: 'm1l5',
          moduleId: 'modulo-1',
          title: 'Ondas e intervalos do ECG',
          type: 'video',
          order: 5,
          duration: '30 min',
          content: {
            description: 'Componentes básicos do traçado eletrocardiográfico'
          }
        },
        {
          id: 'm1l6',
          moduleId: 'modulo-1',
          title: 'Derivações eletrocardiográficas',
          type: 'video',
          order: 6,
          duration: '25 min',
          content: {
            description: 'Sistema de 12 derivações e sua importância'
          }
        },
        {
          id: 'm1l7',
          moduleId: 'modulo-1',
          title: 'Como analisar o ECG passo a passo',
          type: 'video',
          order: 7,
          duration: '35 min',
          content: {
            description: 'Metodologia sistemática de análise do ECG'
          }
        },
        {
          id: 'm1l8',
          moduleId: 'modulo-1',
          title: 'Material: Posicionamento dos eletrodos',
          type: 'material',
          order: 8,
          duration: '10 min',
          content: {
            description: 'Guia prático para posicionamento correto dos eletrodos',
            materials: [
              {
                id: 'm1m1',
                title: 'Posicionamento dos Eletrodos - Guia Ilustrado',
                description: 'PDF com ilustrações detalhadas do posicionamento',
                fileUrl: '/materials/posicionamento-eletrodos.pdf',
                fileType: 'pdf',
                fileSize: 2048000
              }
            ]
          }
        },
        {
          id: 'm1l9',
          moduleId: 'modulo-1',
          title: 'Material: Análise do ECG passo-a-passo',
          type: 'material',
          order: 9,
          duration: '15 min',
          content: {
            description: 'Protocolo sistemático para análise de ECG',
            materials: [
              {
                id: 'm1m2',
                title: 'Protocolo de Análise - Checklist',
                description: 'Checklist completo para análise sistemática',
                fileUrl: '/materials/protocolo-analise-ecg.pdf',
                fileType: 'pdf',
                fileSize: 1536000
              }
            ]
          }
        },
        {
          id: 'm1l10',
          moduleId: 'modulo-1',
          title: 'Material: Eletrocardiograma normal',
          type: 'material',
          order: 10,
          duration: '20 min',
          content: {
            description: 'Características do ECG normal e variações fisiológicas',
            materials: [
              {
                id: 'm1m3',
                title: 'ECG Normal - Atlas',
                description: 'Exemplos de traçados normais e variações',
                fileUrl: '/materials/ecg-normal-atlas.pdf',
                fileType: 'pdf',
                fileSize: 3072000
              }
            ]
          }
        },
        {
          id: 'm1-quiz',
          moduleId: 'modulo-1',
          title: 'Questionário do Módulo 1',
          type: 'quiz',
          order: 11,
          duration: '30 min',
          content: {
            description: 'Avaliação dos conhecimentos básicos sobre registro do ECG, ondas e intervalos, derivações e análise passo-a-passo',
            quiz: {
              id: 'quiz-modulo-1',
              title: 'Questionário do Módulo 1 - Registro do ECG, Ondas e Intervalos, Derivações, ECG Passo-a-Passo',
              description: 'Avaliação baseada no arquivo Excel: registro do ECG, ondas e intervalos, derivações e análise passo-a-passo',
              passingScore: 70,
              timeLimit: 1800,
              questions: [
                {
                  id: 'q1m1',
                  question: 'A onda P no eletrocardiograma representa:',
                  type: 'multiple_choice',
                  options: [
                    'A despolarização ventricular',
                    'A repolarização atrial',
                    'A despolarização atrial',
                    'A repolarização ventricular'
                  ],
                  correctAnswer: 'A despolarização atrial',
                  explanation: 'A onda P corresponde à despolarização atrial, ou seja, o processo elétrico que prepara os átrios para a contração.',
                  points: 3,
                  difficulty: 'easy'
                },
                {
                  id: 'q2m1',
                  question: 'O complexo QRS no ECG reflete principalmente:',
                  type: 'multiple_choice',
                  options: [
                    'A repolarização atrial',
                    'A despolarização ventricular',
                    'A repolarização ventricular',
                    'A contração atrial'
                  ],
                  correctAnswer: 'A despolarização ventricular',
                  explanation: 'O complexo QRS representa a despolarização ventricular, evento que desencadeia a contração dos ventrículos.',
                  points: 3,
                  difficulty: 'easy'
                },
                {
                  id: 'q3m1',
                  question: 'No ECG, a repolarização ventricular é representada em sua totalidade por:',
                  type: 'multiple_choice',
                  options: [
                    'Intervalo QT',
                    'Onda T',
                    'Segmento ST',
                    'Segmento ST e onda T'
                  ],
                  correctAnswer: 'Segmento ST e onda T',
                  explanation: 'A repolarização ventricular completa é representada pelo intervalo QT, do início do QRS ao final da onda T.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q4m1',
                  question: 'O intervalo QT mede o tempo:',
                  type: 'multiple_choice',
                  options: [
                    'Da despolarização atrial até a repolarização ventricular',
                    'Do início da despolarização ventricular até o final da repolarização ventricular',
                    'Apenas da repolarização ventricular',
                    'Da repolarização atrial'
                  ],
                  correctAnswer: 'Do início da despolarização ventricular até o final da repolarização ventricular',
                  explanation: 'A repolarização ventricular engloba tanto o segmento ST quanto a onda T porque começa logo após o término da despolarização (ponto J) e se estende até o completo restabelecimento do potencial de repouso, representado pelo final da onda T.',
                  points: 4,
                  difficulty: 'hard'
                },
                {
                  id: 'q5m1',
                  question: 'O ponto J e o segmento ST no ECG correspondem respectivamente a:',
                  type: 'multiple_choice',
                  options: [
                    'O início da onda P e a despolarização atrial',
                    'O final do complexo QRS e o início do segmento ST, e a linha isoelétrica entre o QRS e a onda T',
                    'O final da onda T e a repolarização atrial',
                    'O início do intervalo QT e a despolarização atrial'
                  ],
                  correctAnswer: 'O final do complexo QRS e o início do segmento ST, e a linha isoelétrica entre o QRS e a onda T',
                  explanation: 'O ponto J marca onde termina o QRS e começa o segmento ST. O segmento ST é a linha isoelétrica entre o QRS e a onda T.',
                  points: 4,
                  difficulty: 'hard'
                },
                {
                  id: 'q6m1',
                  question: 'Sobre o registro eletrocardiográfico, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'O eletrocardiógrafo registra diferenças de pressão cardíaca por meio de sensores torácicos, com papel correndo a 10 mm/s',
                    'O papel do ECG registra o tempo no eixo vertical e a voltagem no eixo horizontal, com padrão de 20 mm/mV',
                    'O ECG deve ser registrado, por padrão, na velocidade de 25 mm/s e calibração de 10 mm/mV',
                    'Cada quadrado pequeno equivale a 200 ms no eixo horizontal e 1 mV no eixo vertical'
                  ],
                  correctAnswer: 'O ECG deve ser registrado, por padrão, na velocidade de 25 mm/s e calibração de 10 mm/mV',
                  explanation: 'Por padrão o ECG é registrado a 25 mm/s e 10 mm/mV; o tempo está representado no eixo horizontal e a voltagem no eixo vertical. Cada quadrado pequeno equivale a 40 ms e 0,1 mV.',
                  points: 3,
                  difficulty: 'medium'
                },
                {
                  id: 'q7m1',
                  question: 'Sobre a atividade elétrica cardíaca e seu registro no ECG, marque a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'Em repouso, as células estão polarizadas: intracelular negativo e extracelular positivo, sem corrente',
                    'A despolarização ocorre por influxo de Na+ e Ca2+, tornando o interior mais positivo',
                    'A repolarização celular ocorre pelo influxo de K+, tornando o meio intracelular positivo novamente',
                    'O ECG registra a atividade elétrica por meio das derivações, observando o fenômeno por diferentes ângulos'
                  ],
                  correctAnswer: 'A repolarização celular ocorre pelo influxo de K+, tornando o meio intracelular positivo novamente',
                  explanation: 'A repolarização ocorre pelo efluxo (saída) de K+, restaurando a negatividade intracelular.',
                  points: 4,
                  difficulty: 'hard'
                },
                {
                  id: 'q8m1',
                  question: 'Sobre as derivações aumentadas (aVR, aVL e aVF), marque a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'aVR é orientada para o braço direito (~ −150°)',
                    'aVL é orientada para o braço esquerdo (~ −30°)',
                    'aVF é orientada para a perna esquerda (+90°)',
                    'aVR tem sempre polaridade positiva e representa a atividade elétrica do átrio esquerdo'
                  ],
                  correctAnswer: 'aVR tem sempre polaridade positiva e representa a atividade elétrica do átrio esquerdo',
                  explanation: 'aVR geralmente mostra deflexões negativas e não representa especificamente o átrio esquerdo; a afirmação da letra D é incorreta.',
                  points: 4,
                  difficulty: 'hard'
                },
                {
                  id: 'q9m1',
                  question: 'Sobre as derivações bipolares dos membros (D1, D2 e D3), marque a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'D1 registra a diferença de potencial entre o braço esquerdo (+) e o braço direito (−)',
                    'D2 registra a diferença de potencial entre a perna esquerda (+) e o braço direito (−)',
                    'D3 registra a diferença de potencial entre a perna esquerda (+) e o braço esquerdo (−)',
                    'D2 registra a diferença de potencial entre a perna direita (+) e o braço esquerdo (−)'
                  ],
                  correctAnswer: 'D2 registra a diferença de potencial entre a perna direita (+) e o braço esquerdo (−)',
                  explanation: 'A perna direita é eletrodo terra e não participa das derivações bipolares. D2 correto é perna esquerda (+) − braço direito (−).',
                  points: 4,
                  difficulty: 'hard'
                },
                {
                  id: 'q10m1',
                  question: 'Sobre o posicionamento das derivações precordiais (V1 a V6), marque a alternativa CORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'V1 e V2 no 2º espaço intercostal, paraesternal direito e esquerdo respectivamente',
                    'V3 no apêndice xifoide',
                    'V4 no 5º espaço intercostal, linha médio-clavicular esquerda',
                    'V6 no 5º espaço intercostal, linha axilar posterior'
                  ],
                  correctAnswer: 'V4 no 5º espaço intercostal, linha médio-clavicular esquerda',
                  explanation: 'O posicionamento correto é o seguinte: V1 no 4º espaço intercostal, à direita do esterno; V2 no 4º espaço intercostal, à esquerda do esterno; V3 entre V2 e V4; V4 no 5º espaço intercostal, na linha médio-clavicular esquerda; V5 também no 5º espaço intercostal, na linha axilar anterior; e V6 na mesma altura, porém na linha axilar média.',
                  points: 3,
                  difficulty: 'medium'
                },
                {
                  id: 'q11m1',
                  question: 'Sobre as derivações precordiais adicionais, marque a alternativa CORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'As derivações V3R e V4R são utilizadas na suspeita de infarto da parede lateral do ventrículo esquerdo',
                    'As derivações V7, V8 e V9 são posicionadas no hemitórax direito e servem para investigar sobrecarga atrial',
                    'As derivações V3R e V4R são posicionadas no hemitórax direito e auxiliam na detecção de infarto do ventrículo direito',
                    'As derivações V7, V8 e V9 são colocadas em posição posterior e têm como principal utilidade o diagnóstico de taquicardias supraventriculares'
                  ],
                  correctAnswer: 'As derivações V3R e V4R são posicionadas no hemitórax direito e auxiliam na detecção de infarto do ventrículo direito',
                  explanation: 'As derivações V3R e V4R são posicionadas no hemitórax direito e são fundamentais para investigar infarto do ventrículo direito. Já as derivações V7, V8 e V9 são aplicadas na parede posterior, sendo úteis na detecção de infarto da parede lateral do ventrículo esquerdo.',
                  points: 5,
                  difficulty: 'hard'
                },
                {
                  id: 'q12m1',
                  question: 'Sobre a análise passo a passo do ECG, marque a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'Análise estruturada começa por identificação, calibração (25 mm/s e 10 mm/mV) e exclusão de artefatos',
                    'O exame sistematizado evita foco em achados chamativos e garante leitura completa',
                    'O intervalo PR normal é 120–200 ms; PR curto sugere via acessória, e PR longo pode indicar BAV de 1º grau',
                    'QRS até 120 ms é sempre normal, dispensando análise de morfologia ou investigação de bloqueios'
                  ],
                  correctAnswer: 'QRS até 120 ms é sempre normal, dispensando análise de morfologia ou investigação de bloqueios',
                  explanation: 'QRS ≤ 120 ms não dispensa análise morfológica. Mesmo com duração normal, podem existir bloqueios incompletos ou outras alterações que requerem avaliação da morfologia do complexo.',
                  points: 5,
                  difficulty: 'hard'
                }
              ]
            }
          }
        }
      ]
    },
    {
      id: 'modulo-2',
      courseId: 'mestre-do-ecg',
      title: 'Módulo 2 – Onda P',
      description: 'Análise detalhada da onda P e despolarização atrial',
      order: 2,
      lessons: [
        {
          id: 'm2l1',
          moduleId: 'modulo-2',
          title: 'Onda P e despolarização atrial',
          type: 'video',
          order: 1,
          duration: '25 min',
          content: {
            description: 'Fisiopatologia da despolarização atrial e características da onda P'
          }
        },
        {
          id: 'm2l2',
          moduleId: 'modulo-2',
          title: 'Análise do ritmo cardíaco',
          type: 'video',
          order: 2,
          duration: '30 min',
          content: {
            description: 'Como identificar e classificar os diferentes ritmos cardíacos'
          }
        },
        {
          id: 'm2l3',
          moduleId: 'modulo-2',
          title: 'ECGs – Análise do ritmo',
          type: 'video',
          order: 3,
          duration: '20 min',
          content: {
            description: 'Exercícios práticos de identificação de ritmos'
          }
        },
        {
          id: 'm2l4',
          moduleId: 'modulo-2',
          title: 'Cálculo da FC',
          type: 'video',
          order: 4,
          duration: '20 min',
          content: {
            description: 'Métodos para calcular a frequência cardíaca no ECG'
          }
        },
        {
          id: 'm2l5',
          moduleId: 'modulo-2',
          title: 'ECGs - Cálculo da FC',
          type: 'video',
          order: 5,
          duration: '15 min',
          content: {
            description: 'Exercícios práticos de cálculo de frequência cardíaca'
          }
        },
        {
          id: 'm2l6',
          moduleId: 'modulo-2',
          title: 'Sobrecargas atriais',
          type: 'video',
          order: 6,
          duration: '25 min',
          content: {
            description: 'Identificação de sobrecarga atrial direita e esquerda'
          }
        },
        {
          id: 'm2l7',
          moduleId: 'modulo-2',
          title: 'Bloqueios interatriais',
          type: 'video',
          order: 7,
          duration: '20 min',
          content: {
            description: 'Conceitos e identificação de bloqueios interatriais'
          }
        },
        {
          id: 'm2l8',
          moduleId: 'modulo-2',
          title: 'Material: Anormalidades atriais',
          type: 'material',
          order: 8,
          duration: '15 min',
          content: {
            description: 'Guia completo das anormalidades atriais no ECG',
            materials: [
              {
                id: 'm2m1',
                title: 'Anormalidades Atriais - Guia Prático',
                description: 'PDF com critérios diagnósticos das anormalidades atriais',
                fileUrl: '/materials/anormalidades-atriais.pdf',
                fileType: 'pdf',
                fileSize: 2560000
              }
            ]
          }
        },
        {
          id: 'm2l9',
          moduleId: 'modulo-2',
          title: 'ECGs - Anormalidades atriais',
          type: 'video',
          order: 9,
          duration: '25 min',
          content: {
            description: 'Exercícios práticos de identificação de anormalidades atriais'
          }
        },
        {
          id: 'm2-quiz',
          moduleId: 'modulo-2',
          title: 'Questionário do Módulo 2',
          type: 'quiz',
          order: 10,
          duration: '25 min',
          content: {
            description: 'Avaliação sobre onda P, despolarização atrial, ritmos, frequência cardíaca e anormalidades atriais',
            quiz: {
              id: 'quiz-modulo-2',
              title: 'Questionário do Módulo 2 - Onda P, Despolarização Atrial, Ritmos, FC, Anormalidades Atriais',
              description: 'Avaliação baseada no arquivo Excel: onda P, despolarização atrial, ritmos, frequência cardíaca e anormalidades atriais',
              passingScore: 70,
              timeLimit: 1500,
              questions: [
                {
                  id: 'q1m2',
                  question: 'Sobre a despolarização atrial e sua representação no eletrocardiograma, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'A despolarização atrial inicia-se no nó AV e se propaga apenas para o átrio direito, sendo registrada pela onda Q.',
                    'A onda P corresponde à repolarização atrial, com porção inicial do átrio esquerdo e porção final do átrio direito.',
                    'A despolarização atrial forma um vetor global da esquerda para a direita e para frente, resultando na onda Ta.',
                    'A onda P representa a despolarização atrial: sua porção inicial corresponde ao átrio direito e a porção final ao átrio esquerdo.'
                  ],
                  correctAnswer: 'A onda P representa a despolarização atrial: sua porção inicial corresponde ao átrio direito e a porção final ao átrio esquerdo.',
                  explanation: 'A onda P é a manifestação da despolarização atrial. A porção inicial corresponde à ativação do átrio direito, e a porção final ao átrio esquerdo, propagando-se principalmente da direita para a esquerda. A repolarização atrial é representada pela onda Ta, que geralmente não é visível por ser de baixa amplitude e coincidir com o complexo QRS.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q2m2',
                  question: 'Sobre as características do ritmo sinusal no eletrocardiograma, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'O ritmo sinusal é definido pela presença de ondas P negativas em D1 e aVF, com frequência entre 40 e 60 bpm',
                    'O ritmo sinusal ocorre quando cada onda P é seguida por um QRS, com ondas P positivas em D1, D2 e aVF e frequência entre 50 e 100 bpm',
                    'O ritmo sinusal caracteriza-se por ondas P positivas em D1, aVR e V1.',
                    'O ritmo sinusal é definido por ondas P de morfologia plus-minus e intervalos PR fixos'
                  ],
                  correctAnswer: 'O ritmo sinusal ocorre quando cada onda P é seguida por um QRS, com ondas P positivas em D1, D2 e aVF e frequência entre 50 e 100 bpm',
                  explanation: 'O ritmo sinusal normal é caracterizado por ondas P positivas em D1, D2 e aVF, frequência entre 50–100 bpm e relação P:QRS de 1:1. Além disso, apresenta intervalos RR regulares e morfologia estável da onda P.',
                  points: 3,
                  difficulty: 'medium'
                },
                {
                  id: 'q3m2',
                  question: 'Sobre o ritmo atrial ectópico no eletrocardiograma, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'O ritmo atrial ectópico apresenta ondas P idênticas às do ritmo sinusal, com frequência cardíaca entre 100 e 150 bpm.',
                    'O ritmo atrial ectópico resulta de falha do nó AV, apresentando ondas P invertidas em todas as derivações e intervalo PR sempre curto (< 120 ms).',
                    'O ritmo atrial ectópico apresenta ondas P de morfologia diferente da sinusal.',
                    'O ritmo atrial ectópico é definido pela ausência completa de ondas P, devendo ser diagnosticado pela regularidade dos intervalos RR.'
                  ],
                  correctAnswer: 'O ritmo atrial ectópico apresenta ondas P de morfologia diferente da sinusal.',
                  explanation: 'O ritmo atrial ectópico surge quando outro foco atrial assume a função de marcapasso. Caracteriza-se por ondas P de morfologia distinta da sinusal e frequência entre 50–100 bpm. Quando o foco está na porção inferior dos átrios, as ondas P ficam negativas em derivações inferiores.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q4m2',
                  question: 'Sobre os ritmos de escape, assinale a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'O nó AV pode assumir a função de marcapasso em casos de falha do nó sinusal, originando um ritmo de escape juncional com frequência entre 40 e 60 bpm.',
                    'O ritmo de escape ventricular apresenta QRS largo (> 120 ms) e frequência geralmente < 40 bpm.',
                    'A hierarquia dos marcapassos segue a taxa de despolarização espontânea: o foco mais lento sempre domina sobre os mais rápidos.',
                    'No ritmo de escape juncional, a ativação simultânea de átrios e ventrículos pode gerar ondas P antes, durante ou após o QRS.'
                  ],
                  correctAnswer: 'A hierarquia dos marcapassos segue a taxa de despolarização espontânea: o foco mais lento sempre domina sobre os mais rápidos.',
                  explanation: 'A hierarquia segue o princípio de que o foco mais rápido domina e inibe os demais. Assim, o nó sinusal (50–100 bpm) suprime o nó AV (40–60 bpm), que por sua vez suprime os focos ventriculares (< 40 bpm). Portanto, a alternativa C está incorreta.',
                  points: 4,
                  difficulty: 'hard'
                },
                {
                  id: 'q5m2',
                  question: 'Sobre as definições de taquiarritmias e do ritmo idioventricular acelerado (RIVA), assinale a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'O ritmo idioventricular acelerado (RIVA) se apresenta com QRS largo e frequência entre 40 e 110 bpm, podendo ocorrer em reperfusão pós-IAM.',
                    'Taquicardias de QRS estreito (≤ 120 ms) são, em geral, de origem supraventricular.',
                    'Taquicardias de QRS largo (> 120 ms) podem ser ventriculares ou supraventriculares com condução aberrante.',
                    'Toda taquicardia de QRS largo é provocada por taquicardia ventricular.'
                  ],
                  correctAnswer: 'Toda taquicardia de QRS largo é provocada por taquicardia ventricular.',
                  explanation: 'Nem toda taquicardia de QRS largo é de origem ventricular. Embora a taquicardia ventricular seja a principal causa, um QRS alargado também pode ocorrer em taquicardias supraventriculares com condução aberrante ou taquicardias supraventriculares que conduzem por via acessória.',
                  points: 4,
                  difficulty: 'hard'
                },
                {
                  id: 'q6m2',
                  question: 'Sobre a identificação de fibrilação atrial (FA) e flutter atrial (FLA) no eletrocardiograma, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'A fibrilação atrial é caracterizada por ondas P regulares e idênticas, seguidas por QRS estreito e ritmo regular.',
                    'O flutter atrial é identificado pela ausência completa de ondas atriais e por um traçado totalmente irregular, sem padrão definido.',
                    'A fibrilação atrial mostra ausência de ondas P bem definidas, presença de ondas fibrilatórias irregulares e ritmo ventricular irregularmente irregular.',
                    'O flutter atrial apresenta ondas P negativas e simétricas em todas as derivações, sem aspecto serrilhado.'
                  ],
                  correctAnswer: 'A fibrilação atrial mostra ausência de ondas P bem definidas, presença de ondas fibrilatórias irregulares e ritmo ventricular irregularmente irregular.',
                  explanation: 'A fibrilação atrial se caracteriza pela ausência de ondas P nítidas e pela presença de ondas fibrilatórias de baixa amplitude, associadas a um ritmo ventricular irregularmente irregular. O flutter atrial, ao contrário, apresenta ondas em "dente de serra" (ondas F), geralmente com condução AV fixa (ex.: 2:1, 3:1).',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q7m2',
                  question: 'Ao analisar o ritmo cardíaco em um ECG, qual sequência é a mais adequada?',
                  type: 'multiple_choice',
                  options: [
                    'Verificar intervalo QT, largura do QRS e morfologia da onda T.',
                    'Avaliar presença e morfologia da onda P, relação P:QRS, duração do QRS e regularidade dos intervalos RR.',
                    'Identificar apenas a largura do QRS, pois isso define a origem do ritmo.',
                    'Confirmar apenas se a frequência cardíaca está entre 60 e 100 bpm.'
                  ],
                  correctAnswer: 'Avaliar presença e morfologia da onda P, relação P:QRS, duração do QRS e regularidade dos intervalos RR.',
                  explanation: 'A análise do ritmo deve ser sistemática: verificar a onda P, sua relação com QRS, largura do QRS e regularidade dos intervalos RR.',
                  points: 3,
                  difficulty: 'medium'
                },
                {
                  id: 'q8m2',
                  question: 'Na avaliação da regularidade do ritmo pelo ECG, qual dos achados abaixo é considerado ritmo irregularmente irregular?',
                  type: 'multiple_choice',
                  options: [
                    'Ritmo sinusal com extrassístoles atriais ocasionais.',
                    'Flutter atrial com condução AV 2:1.',
                    'Fibrilação atrial.',
                    'Taquicardia supraventricular com condução AV fixa.'
                  ],
                  correctAnswer: 'Fibrilação atrial.',
                  explanation: 'O ritmo irregularmente irregular é típico da fibrilação atrial, devido à variabilidade da condução AV sem padrão fixo.',
                  points: 3,
                  difficulty: 'easy'
                },
                {
                  id: 'q9m2',
                  question: 'Sobre os métodos para cálculo da frequência cardíaca no ECG, assinale a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'Em ritmos regulares, a FC pode ser calculada dividindo 1500 pelo número de quadrados pequenos entre dois complexos QRS consecutivos.',
                    'O método de dividir 300 pelo número de quadrados grandes entre duas ondas R é uma forma rápida de estimativa em ritmos regulares.',
                    'Em ritmos irregulares, pode-se contar o número de complexos QRS em 6 segundos (30 quadrados grandes) e multiplicar por 10 para estimar a FC.',
                    'Na fibrilação atrial não é possível estimar a FC apenas com o ECG.'
                  ],
                  correctAnswer: 'Na fibrilação atrial não é possível estimar a FC apenas com o ECG.',
                  explanation: 'Em ritmos regulares, os métodos de 1500/quadrados pequenos, 300/quadrados grandes ou 60/intervalo RR em segundos são confiáveis para estimar a FC no ECG. Em ritmos irregulares, utiliza-se a contagem de QRS em 6 segundos multiplicada por 10.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q10m2',
                  question: 'Na análise do ritmo em um ECG, um paciente apresenta ondas P visíveis, porém com morfologia diferente da sinusal, frequência de 60 bpm e intervalo PR normal. Assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'Trata-se de ritmo sinusal normal, pois a frequência está entre 50–100 bpm.',
                    'Trata-se de ritmo atrial ectópico, caracterizado por ondas P de morfologia diferente, frequência < 100 bpm.',
                    'Trata-se de ritmo de escape juncional, pois há ondas P visíveis antes de cada QRS.',
                    'Trata-se de ritmo ventricular de escape, pois a morfologia das ondas P é diferente da sinusal.'
                  ],
                  correctAnswer: 'Trata-se de ritmo atrial ectópico, caracterizado por ondas P de morfologia diferente, frequência < 100 bpm.',
                  explanation: 'O ritmo atrial ectópico ocorre quando outro foco atrial assume a função de marcapasso. Caracteriza-se por frequência geralmente entre 50–100 bpm e ondas P de morfologia diferente da sinusal.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q11m2',
                  question: 'São critérios de sobrecarga atrial direita, exceto:',
                  type: 'multiple_choice',
                  options: [
                    'Aumento da amplitude da onda P em D2 > 2,5 mm.',
                    'Aumento da amplitude da porção positiva da onda P em V1 > 1,5 mm.',
                    'Aumento da duração da onda P em D2 > 120 ms.',
                    'Complexo qR em V1.'
                  ],
                  correctAnswer: 'Aumento da duração da onda P em D2 > 120 ms.',
                  explanation: 'O aumento da duração da onda P em D2, D3 e aVF corresponde ao bloqueio interatrial. Complexo qR em V1 é um sinal indireto de sobrecarga atrial direita conhecido como sinal de Sodi-Pallares.',
                  points: 4,
                  difficulty: 'hard'
                },
                {
                  id: 'q12m2',
                  question: 'Sobre os bloqueios interatriais (BIA), seus critérios eletrocardiográficos, mecanismos e implicações clínicas, assinale a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'O BIA de 1º grau é definido por onda P ≥ 120 ms, que pode se apresentar bífida em derivações como D2, D3 e aVF.',
                    'O BIA avançado (3º grau) apresenta onda P ≥ 120 ms com morfologia plus-minus em derivações inferiores, indicando bloqueio na região de Bachmann com condução retrógrada pelo seio coronário.',
                    'A associação do BIA com arritmias supraventriculares é conhecida como síndrome de Beyés.',
                    'A presença de onda P > 120 ms no ECG é um marcador altamente específico de sobrecarga atrial esquerda (SAE), sendo critério isolado confiável para este diagnóstico.'
                  ],
                  correctAnswer: 'A presença de onda P > 120 ms no ECG é um marcador altamente específico de sobrecarga atrial esquerda (SAE), sendo critério isolado confiável para este diagnóstico.',
                  explanation: 'A presença de onda P > 120 ms no ECG é um marcador altamente específico de sobrecarga atrial esquerda (SAE), sendo critério isolado confiável para este diagnóstico.',
                  points: 5,
                  difficulty: 'hard'
                }
              ]
            }
          }
        }
      ]
    },
    {
      id: 'modulo-3',
      courseId: 'mestre-do-ecg',
      title: 'Módulo 3 – Intervalo PR',
      description: 'Análise do intervalo PR e condução atrioventricular',
      order: 3,
      lessons: [
        {
          id: 'm3l1',
          moduleId: 'modulo-3',
          title: 'Intervalo PR',
          type: 'video',
          order: 1,
          duration: '30 min',
          content: {
            description: 'Fisiologia da condução AV e importância clínica do intervalo PR'
          }
        },
        {
          id: 'm3l2',
          moduleId: 'modulo-3',
          title: 'ECGs 4 - Alterações do intervalo PR',
          type: 'video',
          order: 2,
          duration: '25 min',
          content: {
            description: 'Exercícios práticos com alterações do intervalo PR'
          }
        },
        {
          id: 'm3-quiz',
          moduleId: 'modulo-3',
          title: 'Questionário do Módulo 3',
          type: 'quiz',
          order: 3,
          duration: '20 min',
          content: {
            description: 'Avaliação sobre intervalo PR e segmento PR',
            quiz: {
              id: 'quiz-modulo-3',
              title: 'Questionário do Módulo 3 - Intervalo PR e Segmento PR',
              description: 'Avaliação baseada no arquivo Excel: intervalo PR e segmento PR',
              passingScore: 70,
              timeLimit: 1200,
              questions: [
                {
                  id: 'q1m3',
                  question: 'Sobre os intervalos e segmentos do ECG, assinale a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'O intervalo PR é medido do início da onda P até o início do complexo QRS.',
                    'O segmento PR corresponde ao pequeno atraso da condução no nó AV, sendo uma linha isoelétrica.',
                    'O segmento ST representa a linha isoelétrica entre o complexo QRS e a onda T.',
                    'O intervalo PR é medido do final da onda P até o final do complexo QRS.'
                  ],
                  correctAnswer: 'O intervalo PR é medido do final da onda P até o final do complexo QRS.',
                  explanation: 'O intervalo PR vai do início da onda P até o início do QRS.',
                  points: 3,
                  difficulty: 'medium'
                },
                {
                  id: 'q2m3',
                  question: 'Sobre as funções do nó atrioventricular (AV), assinale a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'O nó AV retarda a condução do estímulo, permitindo a contração atrial antes da ventricular.',
                    'O nó AV funciona como marcapasso secundário, podendo gerar ritmos de escape juncional.',
                    'O nó AV bloqueia completamente a passagem do estímulo, impedindo a ativação dos ventrículos em condições fisiológicas normais.',
                    'O nó AV atua como filtro, limitando a condução de frequências atriais muito elevadas.'
                  ],
                  correctAnswer: 'O nó AV bloqueia completamente a passagem do estímulo, impedindo a ativação dos ventrículos em condições fisiológicas normais.',
                  explanation: 'O nó AV não bloqueia completamente a condução em condições normais. Ele retarda o estímulo, pode assumir o ritmo em escape e atua como filtro contra altas frequências atriais.',
                  points: 3,
                  difficulty: 'medium'
                },
                {
                  id: 'q3m3',
                  question: 'Sobre as causas de intervalo PR curto, assinale a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'Presença de via acessória, como na síndrome de Wolff-Parkinson-White (WPW).',
                    'Condução acelerada pelo nó AV.',
                    'Ritmo juncional.',
                    'Bloqueio atrioventricular de primeiro grau.'
                  ],
                  correctAnswer: 'Bloqueio atrioventricular de primeiro grau.',
                  explanation: 'O BAV de primeiro grau prolonga o PR (> 200 ms). Intervalo PR curto é visto na pré-excitação ventricular (WPW), na condução AV acelerada ou em ritmos juncionais.',
                  points: 4,
                  difficulty: 'hard'
                },
                {
                  id: 'q4m3',
                  question: 'Assinale a alternativa CORRETA em relação ao infradesnivelamento do segmento PR:',
                  type: 'multiple_choice',
                  options: [
                    'O infradesnivelamento do PR é um dos sinais de pericardite aguda.',
                    'O infradesnivelamento do PR indica bloqueio atrioventricular avançado.',
                    'O infradesnivelamento do PR é típico do ritmo idioventricular acelerado.',
                    'O infradesnivelamento do PR é diagnóstico de síndrome de Wolff-Parkinson-White.'
                  ],
                  correctAnswer: 'O infradesnivelamento do PR é um dos sinais de pericardite aguda.',
                  explanation: 'O infradesnivelamento do PR é um achado típico da pericardite aguda, podendo ser associado a supradesnivelamento difuso do segmento ST.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q5m3',
                  question: 'Sobre o bloqueio atrioventricular (BAV) de primeiro grau, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'Caracteriza-se por intervalo PR < 120 ms, com condução 1:1 entre átrios e ventrículos.',
                    'Caracteriza-se por prolongamento do intervalo PR (> 200 ms), mas sem falha de condução atrioventricular.',
                    'Caracteriza-se por ondas P sem relação com o QRS.',
                    'É sempre uma condição maligna, obrigatoriamente associada a indicação marcapasso definitivo.'
                  ],
                  correctAnswer: 'Caracteriza-se por prolongamento do intervalo PR (> 200 ms), mas sem falha de condução atrioventricular.',
                  explanation: 'O BAV de 1º grau é definido por PR prolongado, mas com condução preservada 1:1. Geralmente de caráter benigno.',
                  points: 3,
                  difficulty: 'medium'
                },
                {
                  id: 'q6m3',
                  question: 'Qual é a alteração eletrocardiográfica característica da pericardite aguda?',
                  type: 'multiple_choice',
                  options: [
                    'Supradesnivelamento difuso do segmento ST associado a infradesnivelamento do PR.',
                    'Supradesnivelamento localizado do ST em apenas uma parede.',
                    'Infradesnivelamento de ST em múltiplas derivações sem supra.',
                    'Onda Q patológica em derivações anteriores.'
                  ],
                  correctAnswer: 'Supradesnivelamento difuso do segmento ST associado a infradesnivelamento do PR.',
                  explanation: 'Na pericardite aguda é típico observar supradesnivelamento difuso de ST (côncavo) associado ao infradesnivelamento do segmento PR.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q7m3',
                  question: 'Sobre o padrão de pré-excitação ventricular, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'Caracteriza-se por intervalo PR curto e presença de onda delta no início do QRS.',
                    'Caracteriza-se por intervalo PR prolongado com bloqueio AV.',
                    'É definida por ondas P serrilhadas sem relação com o QRS.',
                    'Não apresenta risco de taquiarritmias supraventriculares.'
                  ],
                  correctAnswer: 'Caracteriza-se por intervalo PR curto e presença de onda delta no início do QRS.',
                  explanation: 'A WPW apresenta PR curto, onda delta e QRS alargado, devido à condução do estímulo ventricular por via acessória. Pode predispor a taquicardias reentrantes.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q8m3',
                  question: 'Sobre o intervalo PR e suas alterações, assinale a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'O intervalo PR normal varia entre 120 e 200 ms.',
                    'Intervalo PR menor que 120 ms pode indicar presença de via acessória ou ritmo juncional.',
                    'Intervalo PR maior que 200 ms caracteriza bloqueio atrioventricular de 1º grau.',
                    'Intervalo PR encurtado é o achado típico da pericardite aguda.'
                  ],
                  correctAnswer: 'Intervalo PR encurtado é o achado típico da pericardite aguda.',
                  explanation: 'Na pericardite aguda, o achado característico é o infradesnivelamento do segmento PR associado a supradesnivelamento difuso do ST, e não simplesmente o encurtamento do intervalo PR.',
                  points: 4,
                  difficulty: 'hard'
                },
                {
                  id: 'q9m3',
                  question: 'Sobre a interpretação do intervalo PR e suas alterações clínicas, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'Intervalo PR curto associado a onda delta e QRS alargado sugere pré-excitação ventricular.',
                    'Intervalo PR longo, com ausência de condução 1:1 entre P e QRS, define BAV de 1º grau.',
                    'Intervalo PR normal exclui completamente a presença de doenças de condução atrioventricular.',
                    'O infradesnivelamento do segmento PR é achado exclusivo da pericardite aguda.'
                  ],
                  correctAnswer: 'Intervalo PR curto associado a onda delta e QRS alargado sugere pré-excitação ventricular.',
                  explanation: 'Na pré-excitação ventricular há PR curto, onda delta e QRS alargado, devido à condução por via acessória. O BAV de 1º grau mantém condução 1:1, apenas com PR > 200 ms. O intervalo PR normal não exclui doença, e o infradesnivelamento não é exclusivo da pericardite aguda, sendo descrito também no infarto atrial.',
                  points: 5,
                  difficulty: 'hard'
                },
                {
                  id: 'q10m3',
                  question: 'Sobre o intervalo PR e sua relação com o ritmo juncional, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'No ritmo juncional típico, o intervalo PR é sempre prolongado (> 200 ms), pois o estímulo precisa percorrer lentamente o nó AV.',
                    'No ritmo juncional, as ondas P podem surgir antes, durante ou após o QRS, o que explica a variação ou ausência do intervalo PR.',
                    'O intervalo PR normal (120–200 ms) é o achado característico do ritmo juncional, diferenciando-o do ritmo sinusal.',
                    'No ritmo juncional, as ondas P nunca estão presentes, o que impede qualquer avaliação do intervalo PR.'
                  ],
                  correctAnswer: 'No ritmo juncional, as ondas P podem surgir antes, durante ou após o QRS, o que explica a variação ou ausência do intervalo PR.',
                  explanation: 'No ritmo juncional, o estímulo elétrico parte do nó AV, e por isso a ativação dos átrios pode ocorrer antes, ao mesmo tempo ou após a ativação ventricular. Assim, a onda P pode aparecer antes, durante ou depois do QRS, o que leva a um intervalo PR encurtado, ausente ou até impossível de medir, diferentemente do padrão fixo observado no ritmo sinusal.',
                  points: 5,
                  difficulty: 'hard'
                }
              ]
            }
          }
        }
      ]
    },
    {
      id: 'modulo-4',
      courseId: 'mestre-do-ecg',
      title: 'Módulo 4 – Sistema de Condução Cardíaco',
      description: 'Anatomia e fisiologia do sistema de condução',
      order: 4,
      lessons: [
        {
          id: 'm4l1',
          moduleId: 'modulo-4',
          title: 'Sistema de condução',
          type: 'video',
          order: 1,
          duration: '35 min',
          content: {
            description: 'Anatomia e fisiologia do sistema de condução cardíaco'
          }
        },
        {
          id: 'm4l2',
          moduleId: 'modulo-4',
          title: 'Material: Sistema de condução do coração',
          type: 'material',
          order: 2,
          duration: '20 min',
          content: {
            description: 'Atlas anatômico do sistema de condução',
            materials: [
              {
                id: 'm4m1',
                title: 'Sistema de Condução - Atlas Anatômico',
                description: 'Ilustrações detalhadas do sistema de condução cardíaco',
                fileUrl: '/materials/sistema-conducao-atlas.pdf',
                fileType: 'pdf',
                fileSize: 4096000
              }
            ]
          }
        },
        {
          id: 'm4-quiz',
          moduleId: 'modulo-4',
          title: 'Questionário do Módulo 4',
          type: 'quiz',
          order: 3,
          duration: '25 min',
          content: {
            description: 'Avaliação sobre o sistema de condução cardíaco',
            quiz: {
              id: 'quiz-modulo-4',
              title: 'Questionário do Módulo 4 - Sistema de Condução',
              description: 'Avaliação baseada no arquivo Excel: sistema de condução cardíaco',
              passingScore: 70,
              timeLimit: 1500,
              questions: [
                {
                  id: 'q1m4',
                  question: 'Qual estrutura do sistema de condução cardíaco é considerada o marcapasso dominante do coração?',
                  type: 'multiple_choice',
                  options: [
                    'Feixe de Bachmann',
                    'Nó Atrioventricular',
                    'Nó Sinusal',
                    'Feixe de His'
                  ],
                  correctAnswer: 'Nó Sinusal',
                  explanation: 'O nó sinusal, localizado na parede posterolateral do átrio direito próximo à veia cava superior, apresenta a capacidade de automatismo e é o marcapasso dominante do coração.',
                  points: 3,
                  difficulty: 'easy'
                },
                {
                  id: 'q2m4',
                  question: 'Qual estrutura conduz preferencialmente o estímulo elétrico do átrio direito ao átrio esquerdo durante o ritmo sinusal?',
                  type: 'multiple_choice',
                  options: [
                    'Feixe de Bachmann',
                    'Nó Sinusal',
                    'Feixe de His',
                    'Fascículo anterossuperior'
                  ],
                  correctAnswer: 'Feixe de Bachmann',
                  explanation: 'O feixe de Bachmann é a principal via de condução interatrial, transmitindo o impulso do átrio direito para o átrio esquerdo.',
                  points: 3,
                  difficulty: 'medium'
                },
                {
                  id: 'q3m4',
                  question: 'Assinale a alternativa correta em relação as características do nó sinusal:',
                  type: 'multiple_choice',
                  options: [
                    'Está localizado no endocárdio do átrio direito, próximo ao triângulo de Koch, sendo a única conexão elétrica entre átrios e ventrículos.',
                    'É uma estrutura subepicárdica alongada, localizada na parede posterolateral do átrio direito, próximo à desembocadura da veia cava superior.',
                    'Possui células desprovidas de automatismo, dependendo exclusivamente de estímulos do sistema nervoso autônomo para iniciar a despolarização.',
                    'Recebe suprimento arterial da coronária direita em 90% dos indivíduos e da circunflexa em apenas 10%.'
                  ],
                  correctAnswer: 'É uma estrutura subepicárdica alongada, localizada na parede posterolateral do átrio direito, próximo à desembocadura da veia cava superior.',
                  explanation: 'O nó sinusal é o marcapasso dominante do coração, localizado na parede posterolateral do átrio direito, próximo à veia cava superior. Recebe irrigação principalmente da coronária direita (55–60%) e, em menor proporção, da circunflexa (40–45%). Ele tem a propriedade de automatismo, sendo capaz de gerar despolarizações espontâneas.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q4m4',
                  question: 'Sobre o nó atrioventricular (AV), assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'Localiza-se no subepicárdio do átrio direito, próximo à veia cava superior, sendo o marcapasso dominante do coração.',
                    'Sua principal função é acelerar a condução do estímulo atrial para garantir que a sístole ventricular ocorra logo após a sístole atrial.',
                    'É a única conexão elétrica normal entre átrios e ventrículos, sendo responsável por um atraso fisiológico que permite o enchimento ventricular antes da contração.',
                    'Recebe suprimento arterial da artéria do nó AV, originada da artéria circunflexa em cerca de 90% dos indivíduos.'
                  ],
                  correctAnswer: 'É a única conexão elétrica normal entre átrios e ventrículos, sendo responsável por um atraso fisiológico que permite o enchimento ventricular antes da contração.',
                  explanation: 'O nó atrioventricular está situado no triângulo de Koch e é a única via de conexão elétrica normal entre átrios e ventrículos. Ele promove um atraso fisiológico na condução elétrica, fundamental para permitir o enchimento ventricular antes da contração.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q5m4',
                  question: 'Sobre as funções do nó AV, assinale a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'Modula o impulso atrial transmitido aos ventrículos, produzindo um atraso que permite o enchimento ventricular antes da contração.',
                    'Atua como filtro, limitando o número de impulsos conduzidos dos átrios para os ventrículos durante taquiarritmias atriais.',
                    'Serve como marcapasso secundário do coração, podendo assumir o comando do ritmo quando o nó sinusal falha.',
                    'Acelera a condução elétrica para que a contração atrial e a contração ventricular ocorram de forma simultânea, garantindo sincronia máxima.'
                  ],
                  correctAnswer: 'Acelera a condução elétrica para que a contração atrial e a contração ventricular ocorram de forma simultânea, garantindo sincronia máxima.',
                  explanation: 'O nó AV retarda, e não acelera, a condução elétrica. Esse atraso garante que o ventrículo se encha antes da contração. Além disso, o nó AV atua como filtro durante taquiarritmias e pode assumir como marcapasso secundário quando o nó sinusal falha.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q6m4',
                  question: 'Sobre o feixe de His e o sistema His-Purkinje, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'O feixe de His conecta-se diretamente ao nó sinusal, atravessando o septo interatrial até alcançar os ventrículos.',
                    'O feixe de His percorre de 1 a 2 cm antes de se dividir em ramo direito e ramo esquerdo, sendo a via inicial da condução elétrica ventricular.',
                    'O ramo direito apresenta múltiplas ramificações proximais, enquanto o ramo esquerdo é curto e não possui divisões em fascículos.',
                    'Os fascículos do ramo esquerdo são isolados do miocárdio por tecido conjuntivo apenas em sua porção inicial, perdendo o isolamento próximo à origem do feixe de His.'
                  ],
                  correctAnswer: 'O feixe de His percorre de 1 a 2 cm antes de se dividir em ramo direito e ramo esquerdo, sendo a via inicial da condução elétrica ventricular.',
                  explanation: 'O feixe de His conecta-se à porção distal do nó AV, percorre cerca de 1 a 2 cm e se divide em ramo direito e esquerdo. O sistema His-Purkinje garante a rápida propagação do impulso e a contração sincronizada dos ventrículos.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q7m4',
                  question: 'Em relação ao ramo esquerdo, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'O ramo esquerdo não se divide, percorrendo o septo interventricular até a ponta do ventrículo esquerdo sem ramificações.',
                    'Divide-se em dois fascículos principais: anterossuperior e posteroinferior; em cerca de 65% dos indivíduos existe ainda um terceiro fascículo, o septal (ou anteromedial).',
                    'O fascículo anterossuperior segue em direção ao músculo papilar posterior e termina na parede inferior do ventrículo esquerdo.',
                    'O fascículo posteroinferior é mais delgado na porção inicial e conecta-se exclusivamente à rede de Purkinje da parede anterolateral do ventrículo esquerdo.'
                  ],
                  correctAnswer: 'Divide-se em dois fascículos principais: anterossuperior e posteroinferior; em cerca de 65% dos indivíduos existe ainda um terceiro fascículo, o septal (ou anteromedial).',
                  explanation: 'O ramo esquerdo divide-se em dois fascículos principais (anterossuperior e posteroinferior) e, em aproximadamente 65% dos indivíduos, há também um fascículo septal (ou anteromedial). O ramo direito, por outro lado, não possui essas divisões.',
                  points: 4,
                  difficulty: 'hard'
                },
                {
                  id: 'q8m4',
                  question: 'Sobre as teorias trifascicular e tetrafascicular do sistema de condução intraventricular, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'A teoria trifascicular considera as três divisões terminais: ramo direito,  e os fascículo anterossuperior e posteroinferior do ramo esquerdo.',
                    'A teoria tetrafascicular considera os ramos direito e esquerdo como dois fascículos principais, sem subdivisões adicionais.',
                    'Segundo Rosembaum, o ramo esquerdo não se subdivide, formando um sistema bifascicular que foi posteriormente ampliado para tetrafascicular.',
                    'O fascículo septal (ou anteromedial) não possui relevância anatômica ou clínica, sendo desconsiderado nas discussões sobre as divisões do sistema de condução.'
                  ],
                  correctAnswer: 'A teoria trifascicular considera as três divisões terminais: ramo direito,  e os fascículo anterossuperior e posteroinferior do ramo esquerdo.',
                  explanation: 'Segundo Rosembaum, o sistema de condução intraventricular apresenta três divisões terminais (teoria trifascicular): ramo direito, fascículo anterossuperior e fascículo posteroinferior do ramo esquerdo. Posteriormente, foi descrito o fascículo septal, originando a teoria tetrafascicular, ainda debatida.',
                  points: 5,
                  difficulty: 'hard'
                },
                {
                  id: 'q9m4',
                  question: 'Em relação ao sistema de condução do coração, assinale a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'O nó sinusal está localizado na parede posterolateral do átrio direito, próximo à desembocadura da veia cava superior, sendo o marcapasso dominante do coração.',
                    'O nó AV é a única conexão elétrica normal entre átrios e ventrículos, responsável por um atraso fisiológico que permite o enchimento ventricular antes da sístole.',
                    'O feixe de Bachmann é uma estrutura muscular não especializada que conduz preferencialmente o estímulo ao átrio esquerdo durante o ritmo sinusal.',
                    'O ramo direito do feixe de His divide-se em dois fascículos principais: anterossuperior e posteroinferior, formando um sistema bifascicular.'
                  ],
                  correctAnswer: 'O ramo direito do feixe de His divide-se em dois fascículos principais: anterossuperior e posteroinferior, formando um sistema bifascicular.',
                  explanation: 'A alternativa incorreta foi a que atribuiu ao ramo direito divisões fasciculares (anterossuperior e posteroinferior). Essa subdivisão pertence ao ramo esquerdo. O ramo direito percorre o septo até a região do músculo papilar anterior e só então se divide em ramificações finais nas fibras de Purkinje.',
                  points: 4,
                  difficulty: 'hard'
                },
                {
                  id: 'q10m4',
                  question: 'Em relação à influência do sistema nervoso autônomo sobre o sistema de condução cardíaco, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'A estimulação simpática no nó sinusal diminui a frequência cardíaca e pode levar a bradicardia sinusal.',
                    'A estimulação vagal no nó AV encurta o tempo de condução e reduz o período refratário.',
                    'A estimulação simpática no nó AV encurta o tempo de condução e diminui sua refratariedade, facilitando a passagem dos impulsos.',
                    'A atividade parassimpática aumenta a taxa de despolarização espontânea das células do nó sinusal, acelerando a frequência cardíaca.'
                  ],
                  correctAnswer: 'A estimulação simpática no nó AV encurta o tempo de condução e diminui sua refratariedade, facilitando a passagem dos impulsos.',
                  explanation: 'O sistema nervoso autônomo modula tanto o nó sinusal quanto o nó AV. A estimulação simpática acelera o ritmo e encurta a condução no nó AV, enquanto a estimulação vagal reduz a frequência cardíaca e prolonga a condução atrioventricular.',
                  points: 4,
                  difficulty: 'hard'
                }
              ]
            }
          }
        }
      ]
    },
    {
      id: 'modulo-5',
      courseId: 'mestre-do-ecg',
      title: 'Módulo 5 – Complexo QRS – Eixo Elétrico',
      description: 'Análise do complexo QRS e determinação do eixo elétrico',
      order: 5,
      lessons: [
        {
          id: 'm5l1',
          moduleId: 'modulo-5',
          title: 'Complexo QRS e despolarização ventricular',
          type: 'video',
          order: 1,
          duration: '30 min',
          content: {
            description: 'Fisiologia da despolarização ventricular e formação do QRS'
          }
        },
        {
          id: 'm5l2',
          moduleId: 'modulo-5',
          title: 'Análise do eixo elétrico',
          type: 'video',
          order: 2,
          duration: '35 min',
          content: {
            description: 'Conceitos e métodos para determinação do eixo elétrico'
          }
        },
        {
          id: 'm5l3',
          moduleId: 'modulo-5',
          title: 'ECGs - Eixo elétrico',
          type: 'video',
          order: 3,
          duration: '20 min',
          content: {
            description: 'Exercícios práticos de determinação do eixo elétrico'
          }
        },
        {
          id: 'm5l4',
          moduleId: 'modulo-5',
          title: 'Bloqueios divisionais',
          type: 'video',
          order: 4,
          duration: '30 min',
          content: {
            description: 'Hemibloqueios anterior e posterior'
          }
        },
        {
          id: 'm5l5',
          moduleId: 'modulo-5',
          title: 'ECGs - Bloqueios divisionais',
          type: 'video',
          order: 5,
          duration: '20 min',
          content: {
            description: 'Exercícios práticos com bloqueios divisionais'
          }
        },
        {
          id: 'm5-quiz',
          moduleId: 'modulo-5',
          title: 'Questionário do Módulo 5',
          type: 'quiz',
          order: 6,
          duration: '30 min',
          content: {
            description: 'Avaliação sobre complexo QRS, eixo elétrico e bloqueios divisionais',
            quiz: {
              id: 'quiz-modulo-5',
              title: 'Questionário do Módulo 5 - Eixo Elétrico e Bloqueios Divisionais',
              description: 'Avaliação baseada no arquivo Excel: eixo elétrico e bloqueios divisionais',
              passingScore: 70,
              timeLimit: 1800,
              questions: [
                {
                  id: 'q1m5',
                  question: 'Qual é o intervalo considerado normal para o eixo elétrico do QRS no plano frontal?',
                  type: 'multiple_choice',
                  options: [
                    'Entre -90° e -30°',
                    'Entre -30° e +90°',
                    'Entre +90° e +180°',
                    'Entre 0° e +90°'
                  ],
                  correctAnswer: 'Entre -30° e +90°',
                  explanation: 'O eixo elétrico normal do QRS no plano frontal está situado entre -30° e +90°. Valores fora desse intervalo indicam desvios para esquerda, direita ou extremos.',
                  points: 3,
                  difficulty: 'easy'
                },
                {
                  id: 'q2m5',
                  question: 'Um eixo elétrico do QRS localizado em -45° no plano frontal se encontra em qual quadrante?',
                  type: 'multiple_choice',
                  options: [
                    'Inferior esquerdo',
                    'Superior esquerdo',
                    'Inferior direito',
                    'Superior direito'
                  ],
                  correctAnswer: 'Superior esquerdo',
                  explanation: 'Eixos entre 0° e -90° encontram-se no quadrante superior esquerdo. Logo, -45° está dentro desse intervalo.',
                  points: 3,
                  difficulty: 'medium'
                },
                {
                  id: 'q3m5',
                  question: 'Um eixo elétrico do QRS localizado em +115° no plano frontal se encontra em qual quadrante?',
                  type: 'multiple_choice',
                  options: [
                    'Inferior esquerdo',
                    'Superior esquerdo',
                    'Inferior direito',
                    'Superior direito'
                  ],
                  correctAnswer: 'Inferior direito',
                  explanation: 'Eixos entre +90° e +180° correspondem ao quadrante inferior direito. Logo, +115° está dentro desse intervalo.',
                  points: 3,
                  difficulty: 'medium'
                },
                {
                  id: 'q4m5',
                  question: 'Sobre o sistema de eixos utilizado na análise eletrocardiográfica, assinale a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'O sistema de eixos hexaxial divide o plano frontal em 12 setores de 30° cada, baseados nas derivações dos membros.',
                    'O polo positivo da derivação D1 está situado em 0°, com ângulos negativos acima e positivos abaixo desse eixo.',
                    'O sistema de eixos é utilizado apenas para calcular o vetor do QRS, não servindo para análise das ondas P e T.',
                    'Em adultos, quando D1 e D2 são positivos, o eixo elétrico do QRS é considerado normal.'
                  ],
                  correctAnswer: 'O sistema de eixos é utilizado apenas para calcular o vetor do QRS, não servindo para análise das ondas P e T.',
                  explanation: 'O sistema de eixos pode ser usado para determinar não só o vetor do QRS, mas também os eixos das ondas P e T. Por isso, a alternativa C é incorreta.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q5m5',
                  question: 'Quais são as derivações habitualmente utilizadas para análise rápida do eixo elétrico do QRS no ECG?',
                  type: 'multiple_choice',
                  options: [
                    'D2 e aVR',
                    'D1 e aVF',
                    'aVF e V1',
                    'D1 e D2'
                  ],
                  correctAnswer: 'D1 e D2',
                  explanation: 'Uma forma prática de avaliar rapidamente o eixo elétrico é observar se D1 e D2 apresentam complexos QRS positivos. Quando isso ocorre, o eixo geralmente está dentro da faixa de normalidade.',
                  points: 3,
                  difficulty: 'medium'
                },
                {
                  id: 'q6m5',
                  question: 'Em relação aos desvios do eixo elétrico do QRS no plano frontal, assinale a alternativa correta:',
                  type: 'multiple_choice',
                  options: [
                    'O desvio do eixo para a esquerda é definido quando o QRS se encontra entre 0° e +90°.',
                    'O desvio do eixo para a direita é caracterizado por ângulos entre -30° e -90°.',
                    'O desvio extremo do eixo ocorre quando o QRS está entre -90° e +180°.',
                    'O eixo elétrico normal varia entre -90° e 0°.'
                  ],
                  correctAnswer: 'O desvio extremo do eixo ocorre quando o QRS está entre -90° e +180°.',
                  explanation: 'O eixo elétrico normal situa-se entre -30° e +90°. O desvio para a esquerda ocorre entre -30° e -90°, enquanto o desvio para a direita está entre +90° e +180°. Já o desvio extremo é definido quando o eixo está entre -90° e +180°.',
                  points: 4,
                  difficulty: 'medium'
                },
                {
                  id: 'q7m5',
                  question: 'Se D1 é positivo e D2 é negativo, o eixo elétrico do QRS está:',
                  type: 'multiple_choice',
                  options: [
                    'Desviado para a direita',
                    'Desviado para a esquerda',
                    'Normal',
                    'Indeterminado'
                  ],
                  correctAnswer: 'Desviado para a esquerda',
                  explanation: 'Quando D1 é positivo e D2 negativo, o eixo está fora da faixa de normalidade, caracterizando desvio para a esquerda.',
                  points: 3,
                  difficulty: 'medium'
                },
                {
                  id: 'q8m5',
                  question: 'Se D1 é negativo e D2 é positivo, o eixo elétrico do QRS está:',
                  type: 'multiple_choice',
                  options: [
                    'Desviado para a direita',
                    'Desviado para a esquerda',
                    'Normal',
                    'Indeterminado'
                  ],
                  correctAnswer: 'Desviado para a direita',
                  explanation: 'D1 negativo e D2 positivo indicam que o vetor do QRS está direcionado à direita, configurando desvio de eixo para a direita.',
                  points: 3,
                  difficulty: 'medium'
                },
                {
                  id: 'q9m5',
                  question: 'São critérios eletrocardiográficos diagnósticos de BDAS:',
                  type: 'multiple_choice',
                  options: [
                    'Eixo elétrico do QRS para esquerda, S de D3 > S de D2, tempo de ativação ventricular de aVL > 40 ms.',
                    'Eixo elétrico do QRS além de -45°, morfologia rS na parede inferior, S de D3 > S de D2.',
                    'Progressão lenta de R de V1 a V3, Eixo elétrico do QRS além de -45°, S de D2 > S de D3.',
                    'Eixo elétrico do QRS além de -30°, S de D3 > S de D2, tempo de ativação ventricular de aVL > 45 ms.'
                  ],
                  correctAnswer: 'Eixo elétrico do QRS para esquerda, S de D3 > S de D2, tempo de ativação ventricular de aVL > 40 ms.',
                  explanation: 'O BDAS é caracterizado por desvio do eixo do QRS além de ≤ -45°, morfologia rS na parede inferior com S de D3 maior que S de D2, morfologia rS em D1 e aVL e tempo de ativação ventricular em aVL > 45 ms.',
                  points: 5,
                  difficulty: 'hard'
                },
                {
                  id: 'q10m5',
                  question: 'São critérios eletrocardiográficos diagnósticos de BDPI:',
                  type: 'multiple_choice',
                  options: [
                    'R de D3 > R de D2, tempo de ativação ventricular de aVF > 45 ms, eixo elétrico além de +90°.',
                    'R de D2 > R de D3, progressão lenta de R de V1 a V3, eixo elétrico além de +90°.',
                    'Eixo elétrico além de +110°, R alto em V1 e V2, R de D3 > R de D2.',
                    'Progressão lenta de R de V1 a V3, R de D2 > R de D3, eixo elétrico > +110°.'
                  ],
                  correctAnswer: 'R de D3 > R de D2, tempo de ativação ventricular de aVF > 45 ms, eixo elétrico além de +90°.',
                  explanation: 'O BDPI é definido por desvio do eixo do QRS para a direita (> +90°), morfologia qR na parede inferior com R de D3 maior que R de D2, morfologia rS em D 1 e aVL e tempo de ativação ventricular em aVF > 45 ms.',
                  points: 5,
                  difficulty: 'hard'
                },
                {
                  id: 'q11m5',
                  question: 'Sobre os bloqueios divisionais, assinale a alternativa INCORRETA:',
                  type: 'multiple_choice',
                  options: [
                    'O bloqueio divisional posteroinferior (BDPI) é raro, com prevalência inferior a 0,1% entre os distúrbios de condução intraventriculares, e geralmente aparece associado ao BRD.',
                    'O fascículo posteroinferior possui dupla irrigação sanguínea (descentede anterior e coronária direita), é mais curto e largo, o que o torna menos vulnerável a lesões isoladas.',
                    'O bloqueio divisional anterossuperior (BDAS) tem prevalência entre 0,9 e 1,4% na população geral e pode ser considerado um achado incidental, sem impacto clínico em pacientes sem cardiopatia estrutural.',
                    'O fascículo anterossuperior (BDAS) é irrigado exclusivamente pela artéria coronária direita, sem contribuição da artéria descendente anterior, o que explica sua maior vulnerabilidade.'
                  ],
                  correctAnswer: 'O fascículo anterossuperior (BDAS) é irrigado exclusivamente pela artéria coronária direita, sem contribuição da artéria descendente anterior, o que explica sua maior vulnerabilidade.',
                  explanation: 'O fascículo anterossuperior não é irrigado exclusivamente pela coronária direita. Sua principal irrigação vem dos ramos septais da artéria descendente anterior, podendo, em alguns casos, receber suprimento adicional da artéria do nó AV. Essa irrigação explica por que o BDAS é comum no infarto agudo da parede anterior proximal. Já o BDPI é raro devido à anatomia mais robusta e à dupla irrigação.',
                  points: 5,
                  difficulty: 'hard'
                },
                {
                  id: 'q12m5',
                  question: 'São causas de desvio de eixo para a direita, exceto:',
                  type: 'multiple_choice',
                  options: [
                    'Coração com eixo verticalizado.',
                    'Sobrecarga ventricular direita.',
                    'Bloqueio divisional posteroinferior.',
                    'Bloqueio de ramo direito.'
                  ],
                  correctAnswer: 'Bloqueio de ramo direito.',
                  explanation: 'O desvio de eixo para a direita pode ocorrer em situações como eixo verticalizado fisiológico, sobrecarga ventricular direita, bloqueio divisional posteroinferior e troca de eletrodos dos membros.',
                  points: 4,
                  difficulty: 'medium'
                }
              ]
            }
          }
        }
      ]
    },
    ...additionalModules,
    ...additionalModules2
  ]
}