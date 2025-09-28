import { Quiz } from '@/types/course'

export const sampleQuizzes: Quiz[] = [
  {
    id: 'quiz-ecg-basico',
    title: 'ECG Básico - Módulo 1',
    description: 'Avalie seus conhecimentos básicos sobre eletrocardiograma',
    passingScore: 70,
    timeLimit: 600, // 10 minutos
    questions: [
      {
        id: 'q1',
        question: 'Qual é a velocidade padrão de registro do ECG?',
        type: 'multiple_choice',
        options: [
          '12,5 mm/s',
          '25 mm/s',
          '50 mm/s',
          '100 mm/s'
        ],
        correctAnswer: '25 mm/s',
        explanation: 'A velocidade padrão para registro do ECG é de 25 mm/s, permitindo uma visualização adequada dos complexos.',
        points: 2,
        difficulty: 'easy'
      },
      {
        id: 'q2',
        question: 'A onda P representa qual evento cardíaco?',
        type: 'multiple_choice',
        options: [
          'Despolarização ventricular',
          'Despolarização atrial',
          'Repolarização atrial',
          'Repolarização ventricular'
        ],
        correctAnswer: 'Despolarização atrial',
        explanation: 'A onda P representa a despolarização dos átrios, sendo o primeiro evento elétrico visível no ECG.',
        points: 2,
        difficulty: 'easy'
      },
      {
        id: 'q3',
        question: 'O intervalo PR normal varia entre:',
        type: 'multiple_choice',
        options: [
          '0,08 a 0,12 segundos',
          '0,12 a 0,20 segundos',
          '0,20 a 0,40 segundos',
          '0,40 a 0,60 segundos'
        ],
        correctAnswer: '0,12 a 0,20 segundos',
        explanation: 'O intervalo PR normal varia de 120 a 200 ms (0,12 a 0,20 segundos), representando o tempo de condução atrioventricular.',
        points: 3,
        difficulty: 'medium'
      },
      {
        id: 'q4',
        question: 'Verdadeiro ou Falso: O complexo QRS representa a despolarização ventricular.',
        type: 'true_false',
        correctAnswer: 'Verdadeiro',
        explanation: 'Correto! O complexo QRS representa a despolarização dos ventrículos, sendo o evento de maior amplitude no ECG.',
        points: 2,
        difficulty: 'easy'
      },
      {
        id: 'q5',
        question: 'Quantas derivações padrão possui um ECG de 12 derivações?',
        type: 'text',
        correctAnswer: '12',
        explanation: 'Um ECG padrão possui 12 derivações: 6 derivações dos membros (I, II, III, aVR, aVL, aVF) e 6 derivações precordiais (V1-V6).',
        points: 1,
        difficulty: 'easy'
      }
    ]
  },
  {
    id: 'quiz-arritmias',
    title: 'Arritmias Cardíacas',
    description: 'Teste seus conhecimentos sobre identificação e classificação de arritmias',
    passingScore: 75,
    timeLimit: 900, // 15 minutos
    questions: [
      {
        id: 'q6',
        question: 'Qual é a frequência cardíaca característica da fibrilação atrial?',
        type: 'multiple_choice',
        options: [
          '60-100 bpm',
          '100-150 bpm',
          '150-250 bpm',
          'Variável e irregular'
        ],
        correctAnswer: 'Variável e irregular',
        explanation: 'Na fibrilação atrial, a frequência ventricular é tipicamente irregular e pode variar amplamente.',
        points: 3,
        difficulty: 'medium'
      },
      {
        id: 'q7',
        question: 'Verdadeiro ou Falso: A taquicardia supraventricular sempre apresenta QRS estreito.',
        type: 'true_false',
        correctAnswer: 'Falso',
        explanation: 'Falso. A TSV pode apresentar QRS largo quando há aberrância de condução ou bloqueio de ramo preexistente.',
        points: 4,
        difficulty: 'hard'
      },
      {
        id: 'q8',
        question: 'Qual é o critério principal para diferencicar TV de TSV com aberrância?',
        type: 'multiple_choice',
        options: [
          'Frequência cardíaca',
          'Morfologia do QRS',
          'Presença de ondas P',
          'Todas as anteriores'
        ],
        correctAnswer: 'Todas as anteriores',
        explanation: 'Todos esses critérios são importantes: frequência, morfologia do QRS e relação AV ajudam no diagnóstico diferencial.',
        points: 4,
        difficulty: 'hard'
      },
      {
        id: 'q9',
        question: 'O que caracteriza um bloqueio AV de primeiro grau?',
        type: 'text',
        correctAnswer: 'Intervalo PR prolongado',
        explanation: 'O bloqueio AV de primeiro grau é caracterizado por prolongamento do intervalo PR (>200ms) com condução 1:1.',
        points: 3,
        difficulty: 'medium'
      }
    ]
  },
  {
    id: 'quiz-isquemia',
    title: 'Isquemia e Infarto do Miocárdio',
    description: 'Avalie seus conhecimentos sobre alterações isquêmicas no ECG',
    passingScore: 80,
    timeLimit: 1200, // 20 minutos
    questions: [
      {
        id: 'q10',
        question: 'Qual derivação é mais sensível para detectar infarto inferior?',
        type: 'multiple_choice',
        options: [
          'V1-V2',
          'V3-V4',
          'II, III, aVF',
          'I, aVL'
        ],
        correctAnswer: 'II, III, aVF',
        explanation: 'As derivações II, III e aVF são as derivações inferiores, mais sensíveis para detectar infartos da parede inferior.',
        points: 3,
        difficulty: 'medium'
      },
      {
        id: 'q11',
        question: 'Verdadeiro ou Falso: O supradesnivelamento de ST é sempre indicativo de infarto agudo.',
        type: 'true_false',
        correctAnswer: 'Falso',
        explanation: 'Falso. O supra de ST pode ter outras causas como pericardite, repolarização precoce, aneurisma ventricular, etc.',
        points: 4,
        difficulty: 'hard'
      },
      {
        id: 'q12',
        question: 'Qual é o critério mínimo de supradesnivelamento de ST para diagnóstico de IAMCSST em V2-V3?',
        type: 'multiple_choice',
        options: [
          '1 mm',
          '1,5 mm',
          '2 mm',
          '2,5 mm'
        ],
        correctAnswer: '2 mm',
        explanation: 'Nas derivações V2-V3, o critério é ≥2mm em homens ≥40 anos, ≥2,5mm em homens <40 anos, ≥1,5mm em mulheres.',
        points: 4,
        difficulty: 'hard'
      }
    ]
  }
]