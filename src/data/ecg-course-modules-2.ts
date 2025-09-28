import { CourseModule } from '@/types/course'

// Módulos 11-21 do curso Mestre do ECG baseados nos arquivos Excel
export const additionalModules2: CourseModule[] = [
  {
    id: 'modulo-11',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 11 – Casos Clínicos e Revisão 2 – "Consegue identificar OCA?"',
    description: 'Segunda revisão focada em síndrome coronária aguda',
    order: 11,
    lessons: [
      {
        id: 'm11l1',
        moduleId: 'modulo-11',
        title: 'Casos Clínicos e Revisão 2',
        type: 'video',
        order: 1,
        duration: '45 min',
        content: {
          description: 'Revisão com foco em identificação de OCA'
        }
      },
      {
        id: 'm11l2',
        moduleId: 'modulo-11',
        title: 'ECGs – Revisão OCA-NOCA',
        type: 'video',
        order: 2,
        duration: '35 min',
        content: {
          description: 'Exercícios de revisão sobre OCA e NOCA'
        }
      },
      {
        id: 'm11-quiz',
        moduleId: 'modulo-11',
        title: 'Questionário do Módulo 11',
        type: 'quiz',
        order: 3,
        duration: '30 min',
        content: {
          description: 'Avaliação sobre revisão de síndrome coronária aguda',
          quiz: {
            id: 'quiz-modulo-11',
            title: 'Questionário do Módulo 11 - Casos Clínicos e Revisão 2',
            description: 'Avaliação baseada no arquivo Excel: consegue identificar OCA?',
            passingScore: 80,
            timeLimit: 2400,
            questions: [
              {
                id: 'q1m11',
                question: 'Em relação à topografia do infarto com base na ressonância magnética, o infarto anteroapical produz ondas Q nas derivações:',
                type: 'multiple_choice',
                options: [
                  'D1 e aVL, e às vezes V2.',
                  'D2, D3 e aVF.',
                  'V1-V2 até V4-V6, D1 e aVL.',
                  'V1-V2 até V4-V6.'
                ],
                correctAnswer: 'V1-V2 até V4-V6.',
                explanation: 'O padrão de ondas Q em V1-V2 até V4-V6 é observado no infarto da parede anteroapical por oclusão da artéria descendente anterior distal ao primeiro ramo diagonal.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q2m11',
                question: 'Após uma oclusão coronária aguda, uma série de alterações eletrocardiográficas pode ser observada de maneira cronológica. Em relação a estes achados, assinale a alternativa INCORRETA.',
                type: 'multiple_choice',
                options: [
                  'A primeira alteração que ocorre após a oclusão coronária aguda é o surgimento de uma onda T ampla, positiva, simétrica e de base larga.',
                  'O supradesnivelamento do segmento ST geralmete surge minutos após a oclusão coronária aguda.',
                  'A onda Q patológica pode surgir precocemente e tal achado pode estar relacionado a isquemia do sistema de condução ao invés de um infarto irreversível. Ela poderá se resolver após a reperfusão em tempo apropriado.',
                  'A presença de onda T negativa e simétrica se relaciona a presença de isquemia em curso e seu achado deve levar a suspeita de infarto sem supra.'
                ],
                correctAnswer: 'A presença de onda T negativa e simétrica se relaciona a presença de isquemia em curso e seu achado deve levar a suspeita de infarto sem supra.',
                explanation: 'Onda T negativa é uma alteração tardia na evolução do infarto e indica reperfusão.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q3m11',
                question: 'Sobre o supradesnivelamento do segmento ST no contexto do eletrocardiograma, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'Os critérios das diretrizes atuais definem o supradesnivelamento isquêmico como uma elevação do ponto J em pelo menos duas derivações contíguas, com valores de corte específicos: ≥ 2,5 mm em homens < 40 anos, ≥ 2 mm em homens ≥ 40 anos, ≥ 1,5 mm em mulheres em V2–V3, e ≥ 1 mm nas demais derivações.',
                  'A morfologia convexa ou retificada do ST possui alta especificidade para OCA, enquanto a morfologia côncava, embora menos específica, pode estar presente em até 40% dos pacientes com infarto por DA.',
                  'O infradesnivelamento recíproco do ST, observado em derivações opostas, é altamente específico para IAM e está presente em até 80% dos casos de OCA com supra de ST.',
                  'O supradesnivelamento do segmento ST apresenta elevada sensibilidade para o diagnóstico de OCA, identificando a maioria dos casos.'
                ],
                correctAnswer: 'O supradesnivelamento do segmento ST apresenta elevada sensibilidade para o diagnóstico de OCA, identificando a maioria dos casos.',
                explanation: 'Embora o supradesnivelamento do ST seja altamente específico para OCA (≈ 96%), sua sensibilidade é limitada, em torno de 40%. Isso significa que muitos pacientes com OCA não apresentam o clássico "supra de ST", o que motivou a transição do paradigma IAMCSST/IAMSSST para OCA/NOCA, considerando também outros sinais eletrocardiográficos.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q4m11',
                question: 'Em relação à anatomia coronária e sua irrigação, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'A artéria descendente anterior (DA) irriga os dois terços anteriores do septo interventricular por meio dos ramos septais.',
                  'A artéria circunflexa (CX) origina os ramos marginais obtusos, responsáveis pela irrigação da parede lateral do ventrículo esquerdo.',
                  'O nó sinusal é irrigado exclusivamente pela artéria coronária direita, sendo este achado constante em todos os corações normais.',
                  'A dominância coronária é definida pela origem da artéria descendente posterior: na maioria dos casos (≈ 85%) ela nasce da coronária direita, configurando dominância direita.'
                ],
                correctAnswer: 'O nó sinusal é irrigado exclusivamente pela artéria coronária direita, sendo este achado constante em todos os corações normais.',
                explanation: 'O nó sinusal não é irrigado exclusivamente pela coronária direita. Em cerca de 60% dos casos ele recebe suprimento da coronária direita, mas em aproximadamente 40% a irrigação vem da circunflexa.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q5m11',
                question: 'Entre os padrões morfológicos de supradesnivelamento do segmento ST descritos na literatura, qual das alternativas abaixo corresponde a um padrão de alto risco?',
                type: 'multiple_choice',
                options: [
                  'Supra com morfologia convexa.',
                  'Supra com morfologia côncava ("supra feliz").',
                  'Sinal da barbatana de tubarão.',
                  'Supradesnivelamento sutil.'
                ],
                correctAnswer: 'Sinal da barbatana de tubarão.',
                explanation: 'Entre os padrões morfológicos de alto risco do supradesnivelamento de ST estão o supra em lápide e o sinal da barbatana de tubarão. Ambos se associam a infartos extensos, alto risco de fibrilação ventricular, choque cardiogênico e mortalidade precoce.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q6m11',
                question: 'São sinais de OCA, EXCETO:',
                type: 'multiple_choice',
                options: [
                  'Padrão de "de Winter".',
                  'Infradesnivelamento difuso com supradesnivelamento de aVR.',
                  'Sinal da bandeira da África do Sul.',
                  'Padrão de supradesnivelamento do segmento ST em lápide.'
                ],
                correctAnswer: 'Infradesnivelamento difuso com supradesnivelamento de aVR.',
                explanation: 'O infradesnivelamento difuso com supradesnivelamento de aVR, que não representa sinal típico de OCA, mas sim padrão de isquemia subendocárdica global.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q7m11',
                question: 'O padrão de infra de ST de 1 a 3 mm de V1 a V6 acompanhado de uma onda T alta, positiva e simétrica é característico de qual sinal?',
                type: 'multiple_choice',
                options: [
                  'Padrão de "de Winter".',
                  'Padrão de Aslanger.',
                  'Distorção terminal do QRS.',
                  'Divergência precordial.'
                ],
                correctAnswer: 'Padrão de "de Winter".',
                explanation: 'Os achados se referem ao padrão de "de Winter".',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q8m11',
                question: 'O padrão de supra de ST em D3, mas não em outras derivações inferiores, associado a infra de ST de V4 a V6 e ponto J em V1 mais elevado do que em V2 é característico de qual sinal?',
                type: 'multiple_choice',
                options: [
                  'Padrão de "de Winter".',
                  'Padrão de Aslanger.',
                  'Distorção terminal do QRS.',
                  'Divergência precordial.'
                ],
                correctAnswer: 'Padrão de Aslanger.',
                explanation: 'Os achados se referem ao padrão de Aslanger.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q9m11',
                question: 'A ausência de uma onda S que cruza a linha de base para baixo e ausência de onda J nas derivações V2 ou V3 é característico de qual sinal?',
                type: 'multiple_choice',
                options: [
                  'Padrão de "de Winter".',
                  'Padrão de Aslanger.',
                  'Distorção terminal do QRS.',
                  'Divergência precordial.'
                ],
                correctAnswer: 'Distorção terminal do QRS.',
                explanation: 'Os achados se referem ao padrão de distorção terminal do QRS em V2 e V3.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q10m11',
                question: 'O padrão de supra de ST em V1 e V2 associado a infra de ST em V5 e V6 é característico de qual sinal?',
                type: 'multiple_choice',
                options: [
                  'Padrão de "de Winter".',
                  'Padrão de Aslanger.',
                  'Distorção terminal do QRS.',
                  'Divergência precordial.'
                ],
                correctAnswer: 'Divergência precordial.',
                explanation: 'Os achados se referem ao padrão de divergencia precordial.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q11m11',
                question: 'Faz parte dos critérios de Sgarbossa modificado os seguintes critérios, EXCETO:',
                type: 'multiple_choice',
                options: [
                  'Elevação do ST ≥ 1 mm em concordância com o QRS.',
                  'Razão das amplitudes ST/S ou ST/R em qualquer derivação ≥ 0,25.',
                  'Elevação do ST ≥ 5 mm em discordância com o QRS em qualquer derivação.',
                  'Depressão do ST ≥ 1 mm em V1, V2 ou V3.'
                ],
                correctAnswer: 'Elevação do ST ≥ 5 mm em discordância com o QRS em qualquer derivação.',
                explanation: 'A elevação do ST ≥ 5 mm em discordância com o QRS em qualquer derivação faz parte dos critérios originais de Sgarbossa e não dos modificados que estabeleceu uma relação entre o ST/S ou ST/R.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q12m11',
                question: 'Sobre as características eletrocardiográficas do padrão de Wellens, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'Pode se apresentar como ondas T bifásicas em V2-V3.',
                  'Pode se apresentar como ondas T invertidas e simétricas, maiores que 1 mm, em V2-V3.',
                  'A especificidade do padrão de Wellens para lesão crítica na artéria descendente anterior é elevada.',
                  'A presença de ondas Q patológicas e supradesnivelamento > 2 mm em V2-V3 é fundamental para o diagnóstico.'
                ],
                correctAnswer: 'A presença de ondas Q patológicas e supradesnivelamento > 2 mm em V2-V3 é fundamental para o diagnóstico.',
                explanation: 'O diagnóstico do padrão de Wellens não envolve ondas Q patológicas ou supradesnivelamento acentuado de ST. Pelo contrário, o ST costuma estar isoelétrico ou discretamente alterado. O achado clássico são ondas T bifásicas ou negativas profundas em V2-V3, indicativas de estenose crítica da DA proximal.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q13m11',
                question: 'São sinais de fibrose miocárdica, EXCETO:',
                type: 'multiple_choice',
                options: [
                  'Complexos QS em V2 e V3.',
                  'Onda Q ≥ 30 ms e ≥ 1 mm de profundidade em duas derivações contíguas.',
                  'Dois ou mais notches nas ondas R ou S em duas derivações contíguas correspondendo a um território coronário com QRS > 120 ms.',
                  'Ondas Q rápidas nas derivações infrolaterais.'
                ],
                correctAnswer: 'Ondas Q rápidas nas derivações infrolaterais.',
                explanation: 'Uma onda Q patológica se caracteriza por ser profunda e larga (≥ 30 ms de duração e ≥ 1 mm de profundidade em derivações contíguas), refletindo necrose ou cicatriz miocárdica. Ondas Q rápidas, ao contrário, são variações fisiológicas que podem aparecer em indivíduos normais, especialmente nas derivações inferiores e laterais, não tendo significado patológico de fibrose.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q14m11',
                question: 'No diagnóstico diferencial entre infarto inferior causado por oclusão da coronária direita (CD) e da artéria circunflexa (CX), qual achado no ECG favorece a CD como artéria culpada?',
                type: 'multiple_choice',
                options: [
                  'Supradesnivelamento de ST em D2 maior que em D3.',
                  'Infradesnivelamento de ST em aVL mais intenso que em D1.',
                  'Supradesnivelamento em V5 e V6.',
                  'Infradesnivelamento em V1–V3 maior que a soma do supra inferior.'
                ],
                correctAnswer: 'Infradesnivelamento de ST em aVL mais intenso que em D1.',
                explanation: 'O infradesnivelamento em aVL mais intenso que em D1, associado ao supradesnivelamento em D3 maior que em D2, é altamente sugestivo de oclusão da coronária direita. Já o padrão com ST em D2 > D3 e supra em V5–V6 favorece a circunflexa.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q15m11',
                question: 'Qual é a recomendação para interpretação do ECG quando há suspeita de infarto agudo do miocárdio com supra de ST na presença BRD?',
                type: 'multiple_choice',
                options: [
                  'O BRD exclui diagnóstico de IAM.',
                  'O BRD impede avaliação do segmento ST.',
                  'Qualquer supradesnivelamento do ST fora do padrão esperado deve ser considerado indicativo de isquemia.',
                  'Deve-se sempre aplicar os critérios de Sgarbossa modificados.'
                ],
                correctAnswer: 'Qualquer supradesnivelamento do ST fora do padrão esperado deve ser considerado indicativo de isquemia.',
                explanation: 'No BRD, a presença de supradesnivelamento do ST fora do padrão esperado deve ser considerada sugestiva de isquemia.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q16m11',
                question: 'Qual dos achados abaixo faz parte dos sinais eletrocardiográficos de OCA?',
                type: 'multiple_choice',
                options: [
                  'Onda T hiperaguda.',
                  'Padrão de Aslanger.',
                  'Divergência precordial.',
                  'Todas as alternativas estão corretas.'
                ],
                correctAnswer: 'Todas as alternativas estão corretas.',
                explanation: 'Diversos sinais auxiliam no diagnóstico de OCA, mesmo na ausência de supra clássico de ST: ondas T hiperagudas, sinal de Aslanger, divergência precordial, fórmula de 4 variáveis, distorção terminal do QRS, entre outros.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q17m11',
                question: 'A onda T hiperaguda, primeira alteração eletrocardiográfica em muitos casos de OCA, apresenta qual característica típica?',
                type: 'multiple_choice',
                options: [
                  'Amplitude aumentada, base larga e simetria.',
                  'Aspecto estreito e pontiagudo.',
                  'Sempre acompanhada de ondas Q patológicas.',
                  'Padrão plus-minus.'
                ],
                correctAnswer: 'Amplitude aumentada, base larga e simetria.',
                explanation: 'A onda T hiperaguda é larga, simétrica e de base ampla, sendo marcador precoce de isquemia. Difere da hipercalemia, em que as ondas T são mais estreitas e pontiagudas.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q18m11',
                question: 'Qual alternativa representa corretamente um ponto central no diagnóstico diferencial do supradesnivelamento de ST?',
                type: 'multiple_choice',
                options: [
                  'O supra côncavo exclui IAM.',
                  'A pericardite produz supradesnicelamento de ST localizado.',
                  'Alterações recíprocas aumentam a especificidade para OCA.',
                  'O aneurisma de VE gera supra persistente sem ondas Q.'
                ],
                correctAnswer: 'Alterações recíprocas aumentam a especificidade para OCA.',
                explanation: 'As alterações recíprocas de ST aumentam muito a especificidade para o diagnóstico de OCA e ajudam a diferenciar de causas não isquêmicas, como pericardite, repolarização precoce ou Takotsubo.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q19m11',
                question: 'Em relação às associações de bloqueios intraventriculares, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'O termo bloqueio trifascicular descreve a associação de BRD + BDAS + BAV de 1º grau.',
                  'As combinações clássicas de bloqueio bifascicular são BRD + BDAS, BRD + BDPI e BDAS + BDPI (este último manifestando-se como BRE).',
                  'O BRD associado ao BDPI é a combinação mais comum de bloqueios na prática clínica, sendo observado em quase 1% dos pacientes.',
                  'O BRE é um bloqueio monofascicular.'
                ],
                correctAnswer: 'As combinações clássicas de bloqueio bifascicular são BRD + BDAS, BRD + BDPI e BDAS + BDPI (este último manifestando-se como BRE).',
                explanation: 'O bloqueio bifascicular é definido pela associação de dois fascículos comprometidos no sistema de condução, sendo as combinações possíveis: BRD + BDAS, BRD + BDPI ou BDAS + BDPI (que se expressa como BRE). O BRD + BDAS é a forma mais comum, enquanto o BRD + BDPI é raro e indica doença extensa do sistema de condução.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q20m11',
                question: 'Em relação ao bloqueio de ramo mascarado, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'Indica doença difusa do sistema de condução intraventricular.',
                  'É mais frequentemente observado em pacientes idosos e com doença cardíaca estrutural significativa.',
                  'A ausência de ondas S em D1 e aVL ocorre porque as forças vetoriais finais do BRD se anulam pelas forças desviadas à esquerda.',
                  'Tem prognóstico geralmente benigno.'
                ],
                correctAnswer: 'Tem prognóstico geralmente benigno.',
                explanation: 'O bloqueio de ramo mascarado não é uma condição benigna: está associado a maior mortalidade e incidência de BAVT.',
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
    id: 'modulo-12',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 12 – Onda T e Intervalo QT',
    description: 'Análise da onda T e intervalo QT, alterações da repolarização',
    order: 12,
    lessons: [
      {
        id: 'm12l1',
        moduleId: 'modulo-12',
        title: 'Onda T e alterações da repolarização ventricular',
        type: 'video',
        order: 1,
        duration: '30 min',
        content: {
          description: 'Fisiologia da repolarização ventricular'
        }
      },
      {
        id: 'm12l2',
        moduleId: 'modulo-12',
        title: 'Intervalo QT',
        type: 'video',
        order: 2,
        duration: '25 min',
        content: {
          description: 'Medida e interpretação do intervalo QT'
        }
      },
      {
        id: 'm12l3',
        moduleId: 'modulo-12',
        title: 'Material: Passo-a-passo da análise do Intervalo QT',
        type: 'material',
        order: 3,
        content: {
          description: 'Guia prático para análise do QT',
          materials: [
            {
              id: 'mat11',
              title: 'Análise do Intervalo QT - Guia Prático',
              description: 'PDF com métodos de cálculo e correção',
              fileUrl: '/materials/intervalo-qt.pdf',
              fileType: 'pdf',
              fileSize: 2100000
            }
          ]
        }
      },
      {
        id: 'm12l4',
        moduleId: 'modulo-12',
        title: 'ECGs – Repolarização ventricular',
        type: 'video',
        order: 4,
        duration: '30 min',
        content: {
          description: 'Casos práticos de alterações da repolarização'
        }
      },
      {
        id: 'm12-quiz',
        moduleId: 'modulo-12',
        title: 'Questionário do Módulo 12',
        type: 'quiz',
        order: 5,
        duration: '25 min',
        content: {
          description: 'Avaliação sobre onda T e intervalo QT',
          quiz: {
            id: 'quiz-modulo-12',
            title: 'Questionário do Módulo 12 - Onda T e Intervalo QT',
            description: 'Avaliação baseada no arquivo Excel: onda T e intervalo QT',
            passingScore: 70,
            timeLimit: 1800,
            questions: [
              {
                id: 'q1m12',
                question: 'Qual é a principal diferença entre alterações primárias e secundárias da repolarização ventricular?',
                type: 'multiple_choice',
                options: [
                  'As primárias surgem por alterações da despolarização ventricular.',
                  'As secundárias surgem por alterações diretas da repolarização ventricular.',
                  'As primárias apresentam ondas T geralmente simétricas, enquanto as secundárias apresentam ondas T tipicamente assimétricas.',
                  'As secundárias estão sempre associadas a canalopatias e distúrbios metabólicos.'
                ],
                correctAnswer: 'As primárias apresentam ondas T geralmente simétricas, enquanto as secundárias apresentam ondas T tipicamente assimétricas.',
                explanation: 'As alterações primárias decorrem de distúrbios diretos na repolarização (isquemia, canalopatias, eletrólitos), com ondas T geralmente simétricas. Já as secundárias são consequência de alterações da despolarização (bloqueios, sobrecarga, pré-excitação), produzindo ondas T tipicamente assimétricas e discordantes em relação ao QRS.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q2m12',
                question: 'Em relação às alterações da onda T, qual das alternativas está correta?',
                type: 'multiple_choice',
                options: [
                  'A onda T negativa primária ocorre em bloqueios de ramo, sobrecarga ventricular e pré-excitação.',
                  'A onda T negativa secundária é típica da isquemia miocárdica e costuma ser simétrica e profunda.',
                  'O padrão de Wellens é um exemplo clássico de onda T negativa pós-isquêmica, geralmente em V2-V3, podendo ser bifásica (plus-minus).',
                  'O termo "isquemia subepicárdica" é adequado para descrever a gênese da onda T negativa.'
                ],
                correctAnswer: 'O padrão de Wellens é um exemplo clássico de onda T negativa pós-isquêmica, geralmente em V2-V3, podendo ser bifásica (plus-minus).',
                explanation: 'A onda T negativa primária reflete alteração direta da repolarização (isquemia, reperfusão, pericardite, canalopatias, distúrbios eletrolíticos), enquanto a secundária decorre de alteração da despolarização (bloqueios, sobrecargas, pré-excitação). O padrão de Wellens é o exemplo clássico de onda T negativa pós-isquêmica em V2-V3, podendo apresentar morfologia bifásica (plus-minus). O termo "isquemia subepicárdica" é incorreto e não deve ser utilizado',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q3m12',
                question: 'Qual a principal diferença entre a onda T hiperaguda da isquemia e a onda T da hipercalemia?',
                type: 'multiple_choice',
                options: [
                  'A T hiperaguda é estreita e pontiaguda, enquanto a T da hipercalemia é larga e simétrica.',
                  'A T hiperaguda é ampla e simétrica, enquanto a T da hipercalemia é estreita e pontiaguda.',
                  'Ambas são amplas e simétricas, mas a da hipercalemia é sempre acompanhada de prolongamento do QT.',
                  'Ambas apresentam a mesma morfologia, sendo indistinguíveis no ECG.'
                ],
                correctAnswer: 'A T hiperaguda é ampla e simétrica, enquanto a T da hipercalemia é estreita e pontiaguda.',
                explanation: 'A onda T hiperaguda no contexto de isquemia é ampla, simétrica e de base larga, enquanto a onda T da hipercalemia é estreita, pontiaguda ("em tenda") e frequentemente acompanhada de encurtamento do intervalo QT.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q4m12',
                question: 'São causas de intervalo QT longo, exceto:',
                type: 'multiple_choice',
                options: [
                  'Mutação no gene KCNQ1 com perda de função do canais de potássio.',
                  'Uso de antiarrítmicos classe III.',
                  'Hipocalemia.',
                  'Hipercalcemia.'
                ],
                correctAnswer: 'Hipercalcemia.',
                explanation: 'A hipocalemia, drogas como antiarrítmicos e síndromes congênitas estão entre as principais causas de QT longo. A hipercalcemia, ao contrário, pode encurtar o intervalo QT.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q5m12',
                question: 'São causas de onda T negativa, exceto:',
                type: 'multiple_choice',
                options: [
                  'Miocardiopatia hipertrófica apical.',
                  'Miopericardite.',
                  'Síndrome de Takotsubo.',
                  'Isquemia aguda em curso.'
                ],
                correctAnswer: 'Isquemia aguda em curso.',
                explanation: 'A onda T negativa não indica isquemia aguda em curso. Ela geralmente reflete alteração pós-isquêmica (reperfusão ou infarto antigo), ou decorre de condições como miocardiopatia hipertrófica apical, Takotsubo, pericardite, distúrbios eletrolíticos, entre outras.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q6m12',
                question: 'Como se comporta o intervalo QT em relação à frequência cardíaca?',
                type: 'multiple_choice',
                options: [
                  'O QT encurta durante a bradicardia e alonga durante a taquicardia.',
                  'O QT não sofre influência significativa da frequência cardíaca.',
                  'O QT encurta durante a taquicardia e alonga durante a bradicardia.',
                  'O QT permanece constante, mas a onda T se altera conforme a FC.'
                ],
                correctAnswer: 'O QT encurta durante a taquicardia e alonga durante a bradicardia.',
                explanation: 'O intervalo QT é inversamente proporcional à frequência cardíaca: encurta na taquicardia e se prolonga na bradicardia. Por isso, é necessária a correção (QTc) para padronização.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q7m12',
                question: 'Qual é o limite superior de normalidade do intervalo QTc em adultos, de acordo com a fórmula de Bazett?',
                type: 'multiple_choice',
                options: [
                  '440 ms em homens e 460 ms em mulheres.',
                  '450 ms em homens e 470 ms em mulheres.',
                  '460 ms em homens e 480 ms em mulheres.',
                  '470 ms em homens e 490 ms em mulheres.'
                ],
                correctAnswer: '450 ms em homens e 470 ms em mulheres.',
                explanation: 'Considera-se QTc normal até 450 ms nos homens e até 470 ms nas mulheres. Valores acima desses limites sugerem QT longo, associado a maior risco arrítmico.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q8m12',
                question: 'O intervalo QT longo predispõe principalmente a qual arritmia ventricular?',
                type: 'multiple_choice',
                options: [
                  'Taquicardia ventricular monomórfica sustentada.',
                  'Torsades de Pointes.',
                  'Taquicardia supraventricular paroxística.',
                  'Fibrilação atrial.'
                ],
                correctAnswer: 'Torsades de Pointes.',
                explanation: 'O QT longo, congênito ou adquirido, aumenta o risco de pós-potenciais precoces e desencadeia Torsades de Pointes, uma taquicardia ventricular polimórfica potencialmente fatal.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q9m12',
                question: 'Sobre o intervalo QT, assinale a alternativa correta.',
                type: 'multiple_choice',
                options: [
                  'O intervalo QT representa a repolarização ventricular.',
                  'Quando não há onda Q não é possível medir o intervalo QT.',
                  'O prolongamento do intervalo QT pode predispor à Torsades de Pointes.',
                  'A onda U deve ser incluída obrigatoriamente na medida do intervalo QT.'
                ],
                correctAnswer: 'O prolongamento do intervalo QT pode predispor à Torsades de Pointes.',
                explanation: 'O intervalo QT representa a despolarização e repolarização ventriculares, sendo medido do início do QRS até o final da onda T. Seu prolongamento aumenta o risco de Torsades de Pointes e outras arritmias malignas. A onda U não deve ser incluída na medida.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q10m12',
                question: 'Sobre as formas de correção do intervalo QT em relação à FC, qual das alternativas está correta?',
                type: 'multiple_choice',
                options: [
                  'A fórmula de Bazett é a mais precisa em todas as faixas de FC.',
                  'A fórmula de Fridericia é preferível em bradicardias, enquanto a de Bazett tende a superestimar o QT em taquicardias.',
                  'As fórmulas lineares (Framingham, Hodges, Rautaharju) não são confiáveis como as fórmulas logarítmicas.',
                  'O QTc não precisa ser calculado quando o QT está limítrofe.'
                ],
                correctAnswer: 'A fórmula de Fridericia é preferível em bradicardias, enquanto a de Bazett tende a superestimar o QT em taquicardias.',
                explanation: 'A fórmula de Bazett é a mais usada, mas tende a superestimar o QT em altas FC e subestimar em baixas FC. A fórmula de Fridericia é mais confiável em bradicardias. Fórmulas lineares como Framingham, Hodges e Rautaharju também são aplicáveis na prática clínica.',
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
    id: 'modulo-13',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 13 – Extrassístoles e Bradiarritmias',
    description: 'Diagnóstico de extrassístoles e bradiarritmias baseado no Excel',
    order: 13,
    lessons: [
      {
        id: 'm13l1',
        moduleId: 'modulo-13',
        title: 'Extrassístoles',
        type: 'video',
        order: 1,
        duration: '30 min',
        content: {
          description: 'Extrassístoles atriais e ventriculares'
        }
      },
      {
        id: 'm13l2',
        moduleId: 'modulo-13',
        title: 'ECGs - Extrassístoles',
        type: 'video',
        order: 2,
        duration: '25 min',
        content: {
          description: 'Exercícios práticos de identificação de extrassístoles'
        }
      },
      {
        id: 'm13l3',
        moduleId: 'modulo-13',
        title: 'Disfunção do nó sinusal',
        type: 'video',
        order: 3,
        duration: '25 min',
        content: {
          description: 'Bradicardia sinusal e parada sinusal'
        }
      },
      {
        id: 'm13l4',
        moduleId: 'modulo-13',
        title: 'Bloqueios atrioventriculares',
        type: 'video',
        order: 4,
        duration: '35 min',
        content: {
          description: 'BAV de 1º, 2º e 3º graus'
        }
      },
      {
        id: 'm13l5',
        moduleId: 'modulo-13',
        title: 'Material: Bradiarritmias',
        type: 'material',
        order: 5,
        duration: '20 min',
        content: {
          description: 'Guia completo das bradiarritmias',
          materials: [
            {
              id: 'm13m1',
              title: 'Bradiarritmias - Guia Diagnóstico',
              description: 'PDF com critérios diagnósticos das bradiarritmias',
              fileUrl: '/materials/bradiarritmias.pdf',
              fileType: 'pdf',
              fileSize: 2560000
            }
          ]
        }
      },
      {
        id: 'm13l6',
        moduleId: 'modulo-13',
        title: 'ECGs - Bradiarritmias',
        type: 'video',
        order: 6,
        duration: '30 min',
        content: {
          description: 'Exercícios práticos de identificação de bradiarritmias'
        }
      },
      {
        id: 'm13-quiz',
        moduleId: 'modulo-13',
        title: 'Questionário do Módulo 13',
        type: 'quiz',
        order: 7,
        content: {
          quiz: {
            id: 'quiz-m13',
            title: 'Avaliação - Módulo 13',
            description: 'Teste sobre extrassístoles e bradiarritmias',
            passingScore: 75,
            timeLimit: 1800,
            questions: [
              {
                id: 'q1m13',
                question: 'Quais são os critérios eletrocardiográficos clássicos de uma extrassístole supraventricular?',
                type: 'multiple_choice',
                options: [
                  'QRS largo e bizarro, com pausa compensatória completa.',
                  'Presença de onda P ectópica prematura, morfologia de QRS semelhante ao basal e pausa compensatória incompleta.',
                  'Complexo QRS sempre aberrante, sem onda P.',
                  'Pausa compensatória completa, seguida de QRS alargado.'
                ],
                correctAnswer: 'Presença de onda P ectópica prematura, morfologia de QRS semelhante ao basal e pausa compensatória incompleta.',
                explanation: 'As extrassístoles supraventriculares apresentam onda P ectópica precoce (morfologia diferente da sinusal), QRS geralmente estreito e semelhante ao basal, podendo haver aberrância, e pausa compensatória incompleta.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q2m13',
                question: 'Quais são as características eletrocardiográficas de uma extrassístole ventricular?',
                type: 'multiple_choice',
                options: [
                  'Onda P ectópica precedendo QRS estreito.',
                  'QRS largo e precoce, com morfologia distinta do ritmo basal, geralmente seguido de pausa compensatória completa.',
                  'QRS semelhante ao basal, mas acompanhado de onda P retrógrada.',
                  'QRS estreito, com pausa compensatória incompleta.'
                ],
                correctAnswer: 'QRS largo e precoce, com morfologia distinta do ritmo basal, geralmente seguido de pausa compensatória completa.',
                explanation: 'A extrassístole ventricular se caracteriza por QRS largo (>120 ms), precoce, com morfologia diferente do ritmo basal, seguido usualmente por pausa compensatória completa.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q3m13',
                question: 'Sobre o fenômeno de Wenckebach, qual alternativa está INCORRETA?',
                type: 'multiple_choice',
                options: [
                  'Há prolongamento progressivo do intervalo PR até ocorrer bloqueio de uma onda P.',
                  'O intervalo PR após a onda P bloqueada é maior que o intervalo PR prévio.',
                  'A pausa é menor que o dobro do intervalo PP de base.',
                  'Ocorrem batimentos agrupados, como 3:2 ou 4:3.'
                ],
                correctAnswer: 'O intervalo PR após a onda P bloqueada é maior que o intervalo PR prévio.',
                explanation: 'No Wenckebach típico, o intervalo PR se prolonga progressivamente até uma onda P bloqueada. Após a pausa, o PR reinicia mais curto, e a pausa é sempre menor que o dobro do ciclo basal.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q4m13',
                question: 'Um ECG mostra uma onda P bloqueada. O intervalo PP é regular e o intervalo PR fixo. Qual o diagnóstico?',
                type: 'multiple_choice',
                options: [
                  'BAV de 1º grau.',
                  'BAV de 2º grau Mobitz I.',
                  'BAV de 2º grau Mobitz II.',
                  'BAV de 3º grau.'
                ],
                correctAnswer: 'BAV de 2º grau Mobitz II.',
                explanation: 'No BAV de 2º grau Mobitz II, observa-se ondas P não conduzidas, ou seja, que não produzem um complexo QRS. O intervalo PR das ondas P que conduem são fixos, o que a diferencia do BAV de 2º grau Mobitz I.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q5m13',
                question: 'Assinae a alternativa correta em relação a localização anatômica mais comum dos bloqueios atrioventriculares:',
                type: 'multiple_choice',
                options: [
                  'Mobitz I – geralmente infra-His; Mobitz II – geralmente nodal.',
                  'Mobitz I – geralmente nodal; Mobitz II – geralmente infra-His.',
                  'Todos os BAVs se localizam no nó AV.',
                  'O BAVT sempre se localiza no nó AV.'
                ],
                correctAnswer: 'Mobitz I – geralmente nodal; Mobitz II – geralmente infra-His.',
                explanation: 'O Mobitz I (fenômeno de Wenckebach) ocorre habitualmente no nó AV, de caráter benigno. Já o Mobitz II e os bloqueios mais avançados costumam ser infra-Hisianos, associados a pior prognóstico e necessidade de marcapasso.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q6m13',
                question: 'Qual das alternativas abaixo corresponde a uma causa comum de disfunção do nó sinusal (DNS)?',
                type: 'multiple_choice',
                options: [
                  'Hipotireoidismo e uso de betabloqueadores.',
                  'Síndrome de Brugada.',
                  'Hipertireoidismo e uso de diuréticos de alça.',
                  'Estenose aórtica grave.'
                ],
                correctAnswer: 'Hipotireoidismo e uso de betabloqueadores.',
                explanation: 'A DNS pode ser causada por fatores intrínsecos (fibrose idiopática, doenças infiltrativas, isquemia) ou extrínsecos (fármacos como betabloqueadores, antagonistas de canais de cálcio, digoxina, além de hipotireoidismo, apneia do sono e tônus vagal excessivo).',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q7m13',
                question: 'É manifestação eletrocardiográfica de disfunção do nó sinusal, exceto:',
                type: 'multiple_choice',
                options: [
                  'Parada sinusal.',
                  'Incompetência cronotrópica.',
                  'Dissociação isorrítmica.',
                  'Bloqueio atrioventricular de 3º grau.'
                ],
                correctAnswer: 'Bloqueio atrioventricular de 3º grau.',
                explanation: 'O BAV de 3º grau representa disfunção de condução AV, não sendo manifestação direta da DNS. As alterações típicas da DNS incluem bradicardia sinusal, paradas, bloqueio sinoatrial, incompetência cronotrópica e síndrome bradi-taqui.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q8m13',
                question: 'Sobre o bloqueio atrioventricular total (BAVT), é correto afirmar:',
                type: 'multiple_choice',
                options: [
                  'Há associação constante entre ondas P e QRS.',
                  'A frequência ventricular sempre é maior que a frequência atrial.',
                  'O ritmo de escape pode ser juncional (QRS estreito) ou ventricular (QRS largo).',
                  'Sempre tem origem nodal e bom prognóstico.'
                ],
                correctAnswer: 'O ritmo de escape pode ser juncional (QRS estreito) ou ventricular (QRS largo).',
                explanation: 'No BAVT há dissociação AV com frequência atrial maior que a ventricular. O ritmo de escape pode ser juncional, com QRS estreito e melhor prognóstico, ou ventricular, com QRS largo e pior evolução.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q9m13',
                question: 'No bloqueio AV 2:1, qual das seguintes afirmações é correta?',
                type: 'multiple_choice',
                options: [
                  'Sempre pode ser classificado como Mobitz I.',
                  'Sempre pode ser classificado como Mobitz II.',
                  'Pode ter origem nodal ou infranodal, não sendo possível classificá-lo apenas como tipo I ou II.',
                  'Sempre apresenta QRS estreito e melhora com atropina.'
                ],
                correctAnswer: 'Pode ter origem nodal ou infranodal, não sendo possível classificá-lo apenas como tipo I ou II.',
                explanation: 'O BAV 2:1 caracteriza-se pela condução de apenas uma onda P a cada duas. Ele pode ter origem nodal (QRS estreito, curso benigno) ou infranodal (QRS largo, pior prognóstico), mas não pode ser classificado estritamente como Mobitz I ou II.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q10m13',
                question: 'A síndrome bradi-taqui está geralmente associada a qual condição?',
                type: 'multiple_choice',
                options: [
                  'Taquiarritmias ventriculares alternando com bloqueios de ramo.',
                  'Alternância entre taquiarritmias atriais (FA, flutter) e períodos de pausas sinusais prolongadas.',
                  'Taquicardia supraventricular alternando com fibrilação ventricular.',
                  'Bradicardia sinusal alternando com extrassístoles ventriculares.'
                ],
                correctAnswer: 'Alternância entre taquiarritmias atriais (FA, flutter) e períodos de pausas sinusais prolongadas.',
                explanation: 'A síndrome bradi-taqui é uma forma de disfunção do nó sinusal em que há alternância entre taquiarritmias atriais (FA, flutter) e períodos de bradicardia/pausas sinusais, muitas vezes levando à indicação de marcapasso.',
                points: 4,
                difficulty: 'medium'
              }
            ]
          }
        }
      }
    ]
  },
  {
    id: 'modulo-14',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 14 – Taquicardias de QRS Estreito e Largo',
    description: 'Diagnóstico diferencial das taquicardias',
    order: 14,
    lessons: [
      {
        id: 'm14l1',
        moduleId: 'modulo-14',
        title: 'Classificação das arritmias',
        type: 'video',
        order: 1,
        duration: '25 min',
        content: {
          description: 'Classificação geral das arritmias'
        }
      },
      {
        id: 'm14l2',
        moduleId: 'modulo-14',
        title: 'Material: Classificação das TSVs',
        type: 'material',
        order: 2,
        content: {
          description: 'Material sobre taquicardias supraventriculares',
          materials: [
            {
              id: 'mat12',
              title: 'Classificação das TSVs',
              description: 'PDF com algoritmos diagnósticos',
              fileUrl: '/materials/classificacao-tsvs.pdf',
              fileType: 'pdf',
              fileSize: 2400000
            }
          ]
        }
      },
      {
        id: 'm14l3',
        moduleId: 'modulo-14',
        title: 'Taquicardias atriais',
        type: 'video',
        order: 3,
        duration: '25 min',
        content: {
          description: 'Taquicardia atrial focal e multifocal'
        }
      },
      {
        id: 'm14l4',
        moduleId: 'modulo-14',
        title: 'Fibrilação atrial',
        type: 'video',
        order: 4,
        duration: '30 min',
        content: {
          description: 'Diagnóstico e classificação da FA'
        }
      },
      {
        id: 'm14l5',
        moduleId: 'modulo-14',
        title: 'Flutter atrial',
        type: 'video',
        order: 5,
        duration: '25 min',
        content: {
          description: 'Flutter atrial típico e atípico'
        }
      },
      {
        id: 'm14l6',
        moduleId: 'modulo-14',
        title: 'ECGs - TSVs básico',
        type: 'quiz',
        order: 6,
        content: {
          quiz: {
            id: 'quiz-ecgs-23',
            title: 'ECGs - TSVs básico',
            description: 'Identifique taquicardias supraventriculares básicas',
            passingScore: 75,
            timeLimit: 25,
            questions: [
              {
                id: 'ecg23-q1',
                question: 'Esta taquicardia é:',
                type: 'multiple_choice',
                options: [
                  'Taquicardia sinusal',
                  'Fibrilação atrial',
                  'Flutter atrial',
                  'TRNAV'
                ],
                correctAnswer: 1,
                explanation: 'RR irregular sem ondas P visíveis = FA.',
                points: 15
              },
              {
                id: 'ecg23-q2',
                question: 'O flutter atrial típico apresenta:',
                type: 'multiple_choice',
                options: [
                  'Ondas F em "dente de serra"',
                  'Condução AV 2:1 ou 4:1',
                  'FC atrial ~300 bpm',
                  'Todas as anteriores'
                ],
                correctAnswer: 3,
                explanation: 'Flutter: ondas F, condução 2:1/4:1, FC ~300.',
                points: 15
              }
            ]
          }
        }
      },
      {
        id: 'm14l7',
        moduleId: 'modulo-14',
        title: 'Taquicardias relacionadas ao nó AV',
        type: 'video',
        order: 7,
        duration: '30 min',
        content: {
          description: 'TRNAV e taquicardia juncional'
        }
      },
      {
        id: 'm14l8',
        moduleId: 'modulo-14',
        title: 'Diagnóstico diferencial das Taquicardias de QRS estreito',
        type: 'video',
        order: 8,
        duration: '35 min',
        content: {
          description: 'Algoritmo diagnóstico das TSVs'
        }
      },
      {
        id: 'm14l9',
        moduleId: 'modulo-14',
        title: 'ECGs - TSVs avançado',
        type: 'quiz',
        order: 9,
        content: {
          quiz: {
            id: 'quiz-ecgs-24',
            title: 'ECGs - TSVs avançado',
            description: 'Casos avançados de taquicardias supraventriculares',
            passingScore: 80,
            timeLimit: 30,
            questions: [
              {
                id: 'ecg24-q1',
                question: 'Esta taquicardia irregular com QRS estreito é:',
                type: 'multiple_choice',
                options: [
                  'FA com resposta rápida',
                  'Taquicardia atrial multifocal',
                  'Flutter com condução variável',
                  'Todas possíveis'
                ],
                correctAnswer: 3,
                explanation: 'Taquicardia irregular pode ter várias causas.',
                points: 20
              },
              {
                id: 'ecg24-q2',
                question: 'Para diferenciar TRNAV de TA, observe:',
                type: 'multiple_choice',
                options: [
                  'Início súbito vs gradual',
                  'Resposta a vagal',
                  'Morfologia da onda P',
                  'Todas as anteriores'
                ],
                correctAnswer: 3,
                explanation: 'Todos esses fatores ajudam no diagnóstico diferencial.',
                points: 20
              }
            ]
          }
        }
      },
      {
        id: 'm14l10',
        moduleId: 'modulo-14',
        title: 'Diagnóstico diferencial das taquicardias de QRS largo',
        type: 'video',
        order: 10,
        duration: '40 min',
        content: {
          description: 'TV vs TSV com aberrância'
        }
      },
      {
        id: 'm14l11',
        moduleId: 'modulo-14',
        title: 'Principais critérios de TV',
        type: 'video',
        order: 11,
        duration: '30 min',
        content: {
          description: 'Critérios para diagnóstico de TV'
        }
      },
      {
        id: 'm14l12',
        moduleId: 'modulo-14',
        title: 'Principais algoritmos de TV',
        type: 'video',
        order: 12,
        duration: '35 min',
        content: {
          description: 'Algoritmos de Brugada e Vereckei'
        }
      },
      {
        id: 'm14l13',
        moduleId: 'modulo-14',
        title: 'Material: Algoritmos das taquicardias de QRS largo',
        type: 'material',
        order: 13,
        content: {
          description: 'Material sobre algoritmos diagnósticos',
          materials: [
            {
              id: 'mat13',
              title: 'Algoritmos para Taquicardias de QRS Largo',
              description: 'PDF com fluxogramas diagnósticos',
              fileUrl: '/materials/algoritmos-qrs-largo.pdf',
              fileType: 'pdf',
              fileSize: 3800000
            }
          ]
        }
      },
      {
        id: 'm14l14',
        moduleId: 'modulo-14',
        title: 'ECGs - Taquicardias de QRS largo',
        type: 'quiz',
        order: 14,
        content: {
          quiz: {
            id: 'quiz-ecgs-25',
            title: 'ECGs - Taquicardias de QRS largo',
            description: 'Diferencie TV de TSV com aberrancia',
            passingScore: 80,
            timeLimit: 35,
            questions: [
              {
                id: 'ecg25-q1',
                question: 'Esta taquicardia de QRS largo é:',
                type: 'multiple_choice',
                options: [
                  'Taquicardia ventricular',
                  'TSV com aberrancia',
                  'FA com BRD preexistente',
                  'Taquicardia antidrômica'
                ],
                correctAnswer: 0,
                explanation: 'Dissociação AV e morfologia favorável = TV.',
                points: 25
              },
              {
                id: 'ecg25-q2',
                question: 'Qual critério de Brugada é mais específico?',
                type: 'multiple_choice',
                options: [
                  'QRS > 140ms',
                  'Concordância positiva precordial',
                  'Dissociação AV',
                  'Morfologia de BRD em V1'
                ],
                correctAnswer: 2,
                explanation: 'Dissociação AV é o critério mais específico para TV.',
                points: 20
              }
            ]
          }
        }
      },
      {
        id: 'm14l15',
        moduleId: 'modulo-14',
        title: 'Questionário do Módulo 14',
        type: 'quiz',
        order: 15,
        content: {
          quiz: {
            id: 'quiz-m14',
            title: 'Avaliação - Módulo 14: Taquicardias de QRS Estreito e Largo',
            description: 'Avaliação sobre TSVs, taquicardias ventriculares e critérios diferenciais',
            passingScore: 75,
            timeLimit: 1800,
            questions: [
              {
                id: 'q1m14',
                question: 'São consideradas taquicardias supraventriculares (TSVs) de ritmo irregular, exceto:',
                type: 'multiple_choice',
                options: [
                  'Fibrilação atrial.',
                  'Flutter atrial com bloqueio AV variável.',
                  'Taquicardia atrial multifocal.',
                  'Taquicardia por reentrada nodal.'
                ],
                correctAnswer: 'Taquicardia por reentrada nodal.',
                explanation: 'A TRN típica é uma TSV regular, caracterizada por intervalos RR constantes e RP curto (< 70 ms). Já FA, FLA com bloqueio variável e TAM são arritmias irregulares.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q2m14',
                question: 'Em relação aos intervalos RP e PR nas TSVs, assinale a correta:',
                type: 'multiple_choice',
                options: [
                  'Nas TSVs de RP curto, a onda P pode estar embutida no QRS ou logo após este.',
                  'Nas TSVs de RP longo, o RP é menor que o PR.',
                  'TRN típica apresenta RP longo.',
                  'A TRAV ortodrômica nunca apresenta RP curto.'
                ],
                correctAnswer: 'Nas TSVs de RP curto, a onda P pode estar embutida no QRS ou logo após este.',
                explanation: 'As TSVs podem ser classificadas em RP curto ou longo. A TRN típica é exemplo clássico de RP curto (< 70 ms), enquanto a TRAV ortodrômica costuma apresentar RP > 70 ms. Nas RP longas, TA e TRN atípica são diagnósticos possíveis.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q3m14',
                question: 'Sobre a fibrilação atrial (FA), assinale a alternativa correta:',
                type: 'multiple_choice',
                options: [
                  'É caracterizada por ondas F regulares e idênticas.',
                  'É uma arritmia com atividade atrial desorganizada e intervalos RR irregulares.',
                  'Pode apresenta resposta ventricular fixa em 2:1.',
                  'Não aumenta risco de eventos embólicos.'
                ],
                correctAnswer: 'É uma arritmia com atividade atrial desorganizada e intervalos RR irregulares.',
                explanation: 'A FA é definida por ausência de ondas P, atividade atrial desorganizada (ondas f) e intervalos RR irregularmente irregulares. Está associada a alto risco de tromboembolismo, sendo a arritmia sustentada mais comum na prática clínica.',
                points: 3,
                difficulty: 'easy'
              },
              {
                id: 'q4m14',
                question: 'Sobre o flutter atrial (FLA), é correto afirmar:',
                type: 'multiple_choice',
                options: [
                  'Apresenta frequência atrial entre 240 e 330 bpm, geralmente com ondas F em "dente de serra".',
                  'É sempre regular.',
                  'Nunca se confunde com fibrilação atrial.',
                  'Não apresenta risco de tromboembolismo.'
                ],
                correctAnswer: 'Apresenta frequência atrial entre 240 e 330 bpm, geralmente com ondas F em "dente de serra".',
                explanation: 'O FLA é uma macroreentrada atrial, geralmente dependente do istmo cavotricuspídeo, com ondas F em "dente de serra" e frequência atrial em torno de 300 bpm. Pode ser regular (condução fixa) ou irregular (bloqueio variável), e também aumenta o risco de tromboembolismo.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q5m14',
                question: 'Sobre TRN e TRAV, assinale a alternativa correta:',
                type: 'multiple_choice',
                options: [
                  'A TRN típica apresenta RP longo.',
                  'A TRAV antidrômica geralmente é indistinguível da TV no ECG.',
                  'A TRN não depende de dupla via nodal.',
                  'A TRAV ortodrômica sempre apresenta QRS largo.'
                ],
                correctAnswer: 'A TRAV antidrômica geralmente é indistinguível da TV no ECG.',
                explanation: 'Na TRN típica o RP é curto (< 70 ms) e depende da presença de dupla via nodal. A TRAV ortodrômica cursa com QRS estreito, enquanto a antidrômica apresenta QRS largo e pode simular uma TV.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q6m14',
                question: 'Qual a definição de taquicardia de QRS estreito e largo no ECG?',
                type: 'multiple_choice',
                options: [
                  'FC >90 bpm; QRS estreito < 100 ms; QRS largo ≥ 120 ms.',
                  'FC > 130 bpm; QRS estreito ≤ 120 ms; QRS largo > 120 ms.',
                  'FC > 100 bpm; QRS estreito < 120 ms; QRS largo > 120 ms.',
                  'FC > 90 bpm; QRS estreito < 100 ms; QRS largo > 100 ms.'
                ],
                correctAnswer: 'FC > 100 bpm; QRS estreito < 120 ms; QRS largo > 120 ms.',
                explanation: 'Taquicardias de QRS estreito (< 120 ms) sugerem origem supraventricular com condução normal. Já QRS largo (> 120 ms) pode representar TV, TSV com aberrância ou condução por via acessória.',
                points: 3,
                difficulty: 'easy'
              },
              {
                id: 'q7m14',
                question: 'Sobre os critérios eletrocardiográficos sugestivos de TV, EXCETO:',
                type: 'multiple_choice',
                options: [
                  'O R em aVR.',
                  'Ausência de complexos RS em todas as precordiais.',
                  'Intervalo RS < 100 ms em alguma precordial.',
                  'Tempo de pico da onda R em D2 > 50 ms'
                ],
                correctAnswer: 'Tempo de pico da onda R em D2 > 50 ms',
                explanation: 'O intervalo RS aumentado (> 100 ms) sugere TV pelo algoritmo de Brugada.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q8m14',
                question: 'Qual dos princípios básicos diferencia TV de TSV-A?',
                type: 'multiple_choice',
                options: [
                  'Na TV, a ativação ventricular inicial é rápida e curta.',
                  'Na TV, a ativação inicial é lenta, célula a célula, fora do sistema His-Purkinje.',
                  'Na TSV-A, a ativação inicial é mais lenta que a médio-terminal.',
                  'O eixo da TSV-A é frequentemente desviado para o quadrante superior direito.'
                ],
                correctAnswer: 'Na TV, a ativação inicial é lenta, célula a célula, fora do sistema His-Purkinje.',
                explanation: 'Na TV, a ativação inicial é lenta por ocorrer fora do sistema de condução especializado, resultando em critérios como RS > 100 ms ou Vi/Vt ≤ 1. Já a TSV-A usa o sistema His-Purkinje, com início rápido e médio-final alargado.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q9m14',
                question: 'Sobre dissociação AV durante taquicardia de QRS largo, é correto afirmar:',
                type: 'multiple_choice',
                options: [
                  'É altamente sensível, mas pouco específico para TV.',
                  'É altamente específico, mas pouco sensível para TV.',
                  'Quando presente, descarta TV.',
                  'Indica sempre condução retrógrada intacta.'
                ],
                correctAnswer: 'É altamente específico, mas pouco sensível para TV.',
                explanation: 'A dissociação AV tem especificidade próxima a 100% para TV, mas baixa sensibilidade, já que pode estar ausente em até 50% das TVs com condução retrógrada VA.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q10m14',
                question: 'Sobre os algoritmos diagnósticos de TV, assinale a correta:',
                type: 'multiple_choice',
                options: [
                  'O algoritmo de Brugada utiliza apenas a derivação aVR.',
                  'O algoritmo de Vereckei usa quatro etapas baseadas em aVR.',
                  'O critério de Pava avalia a ausência de RS em todas as precordiais.',
                  'Os critérios morfológicos estão presentes no algoritmo de Vereckei.'
                ],
                correctAnswer: 'O algoritmo de Vereckei usa quatro etapas baseadas em aVR.',
                explanation: 'O algoritmo de Brugada utiliza quatro etapas sequenciais envolvendo várias derivações; o de Vereckei-aVR é baseado exclusivamente na derivação aVR.',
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
    id: 'modulo-15',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 15 – Vias Acessórias e Pré-excitação ventricular',
    description: 'Síndromes de pré-excitação',
    order: 15,
    lessons: [
      {
        id: 'm15l1',
        moduleId: 'modulo-15',
        title: 'Vias acessórias, pré-excitação ventricular e algoritmo EPM',
        type: 'video',
        order: 1,
        duration: '40 min',
        content: {
          description: 'Síndrome de WPW e algoritmo EPM'
        }
      },
      {
        id: 'm15l2',
        moduleId: 'modulo-15',
        title: 'Material: Algoritmo EPM',
        type: 'material',
        order: 2,
        content: {
          description: 'Material sobre algoritmo EPM',
          materials: [
            {
              id: 'mat14',
              title: 'Algoritmo EPM - Localização de Vias',
              description: 'PDF com algoritmo de localização',
              fileUrl: '/materials/algoritmo-epm.pdf',
              fileType: 'pdf',
              fileSize: 2800000
            }
          ]
        }
      },
      {
        id: 'm15l3',
        moduleId: 'modulo-15',
        title: 'ECGs - Vias acessórias',
        type: 'quiz',
        order: 3,
        content: {
          quiz: {
            id: 'quiz-ecgs-26',
            title: 'ECGs - Vias acessórias',
            description: 'Identifique e localize vias acessórias',
            passingScore: 75,
            timeLimit: 30,
            questions: [
              {
                id: 'ecg26-q1',
                question: 'Este ECG apresenta:',
                type: 'multiple_choice',
                options: [
                  'Síndrome de WPW manifesta',
                  'Síndrome de WPW oculta',
                  'Via acessória incapacitada',
                  'ECG normal'
                ],
                correctAnswer: 0,
                explanation: 'PR curto + onda delta = WPW manifesta.',
                points: 20
              },
              {
                id: 'ecg26-q2',
                question: 'A localização da via pelo algoritmo EPM indica:',
                type: 'multiple_choice',
                options: [
                  'Via posterosseptal',
                  'Via ántero-septal',
                  'Via lateral esquerda',
                  'Via lateral direita'
                ],
                correctAnswer: 0,
                explanation: 'Análise da polaridade da onda delta pelo EPM.',
                points: 20
              }
            ]
          }
        }
      },
      {
        id: 'm15l4',
        moduleId: 'modulo-15',
        title: 'Questionário do Módulo 15',
        type: 'quiz',
        order: 4,
        content: {
          quiz: {
            id: 'quiz-m15',
            title: 'Avaliação - Módulo 15',
            description: 'Teste sobre vias acessórias',
            passingScore: 75,
            timeLimit: 25,
            questions: [
              {
                id: 'q1m15',
                question: 'São sinais de pré-excitação ventricular no ECG, exceto:',
                type: 'multiple_choice',
                options: [
                  'Intervalo PR < 120 ms.',
                  'Presença de onda delta.',
                  'Complexo QRS ≥ 120 ms.',
                  'Intervalo QT curto.'
                ],
                correctAnswer: 'Intervalo QT curto.',
                explanation: 'A pré-excitação se caracteriza por PR curto, onda delta e QRS alargado. O QT curto não faz parte do quadro.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q2m15',
                question: 'Qual arritmia é a mais frequentemente associada às vias acessórias?',
                type: 'multiple_choice',
                options: [
                  'Taquicardia atrial.',
                  'Taquicardia por reentrada nodal (TRN).',
                  'Taquicardia por reentrada atrioventricular (TRAV).',
                  'Flutter atrial.'
                ],
                correctAnswer: 'Taquicardia por reentrada atrioventricular (TRAV).',
                explanation: 'A TRAV ortodrômica é a arritmia mais comum em portadores de vias acessórias, representando cerca de 90% dos casos.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q3m15',
                question: 'Sobre a síndrome de Wolff-Parkinson-White (WPW), assinale a correta:',
                type: 'multiple_choice',
                options: [
                  'É definida pela presença de pré-excitação no ECG, mesmo sem sintomas.',
                  'Exige a associação de pré-excitação e taquiarritmia sintomática.',
                  'Está presente em qualquer paciente com via acessória.',
                  'É sinônimo de pré-excitação oculta.'
                ],
                correctAnswer: 'Exige a associação de pré-excitação e taquiarritmia sintomática.',
                explanation: 'A síndrome de WPW é definida pela associação de pré-excitação (onda delta e PR curto) com taquiarritmia sintomática. Quando não há sintomas, fala-se apenas em pré-excitação ventricular.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q4m15',
                question: 'Sobre as manifestações clínicas e eletrocardiográficas das vias acessórias, é correto afirmar:',
                type: 'multiple_choice',
                options: [
                  'Podem ser intermitentes, ocultas, aparentes ou inaparentes.',
                  'Sempre se manifestam com onda delta fixa.',
                  'Só apresentam condução anterógrada.',
                  'Não participam de circuitos de reentrada.'
                ],
                correctAnswer: 'Podem ser intermitentes, ocultas, aparentes ou inaparentes.',
                explanation: 'As vias acessórias podem se manifestar de formas variadas: ocultas (apenas retrógradas), intermitentes (desaparecem em alguns momentos), aparentes e inaparentes.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q5m15',
                question: 'Em relação à localização das vias acessórias, assinale a correta:',
                type: 'multiple_choice',
                options: [
                  'Podem estar em qualquer ponto do anel AV, mas os locais mais comuns são parede livre esquerda e região posterosseptal.',
                  'Estão restritas à parede lateral direita.',
                  'São sempre septais anteriores.',
                  'Não podem ser localizadas pelo ECG.'
                ],
                correctAnswer: 'Podem estar em qualquer ponto do anel AV, mas os locais mais comuns são parede livre esquerda e região posterosseptal.',
                explanation: 'As vias acessórias podem ocorrer em diferentes pontos, mas os locais mais frequentes são a parede livre esquerda e a região posterosseptal. O ECG auxilia na localização, especialmente pelo algoritmo EPM.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q6m15',
                question: 'Paciente apresenta onda delta negativa em D1 e aVL, com R > S em V1, além de onda delta positiva em D3. Pela aplicação do algoritmo EPM, qual a provável localização da via?',
                type: 'multiple_choice',
                options: [
                  'Via anterolateral esquerda',
                  'Via anterosseptal direita',
                  'Via posterosseptal esquerda',
                  'Via posterolateral direita'
                ],
                correctAnswer: 'Via anterolateral esquerda',
                explanation: 'O padrão descrito (onda delta negativa em D1 e aVL + R > S em V1) é característico de via anterolateral esquerda.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q7m15',
                question: 'Paciente apresenta QRS negativo em V1, onda delta negativa em D3 e transição precordial até V3. Qual a provável localização da via acessória pelo EPM?',
                type: 'multiple_choice',
                options: [
                  'Via posterosseptal direita',
                  'Via anterosseptal direita',
                  'Via lateral esquerda',
                  'Via posterolateral esquerda'
                ],
                correctAnswer: 'Via posterosseptal direita',
                explanation: 'A combinação de QRS negativo em V1, onda delta negativa em D3 e transição até V3 é típica de via posterosseptal direita.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q8m15',
                question: 'Paciente com complexo QRS negativo em V1, onda delta negativa em D3 e transição da onda R apenas em V4. Pela aplicação do algoritmo EPM, a via acessória é:',
                type: 'multiple_choice',
                options: [
                  'Posterolateral direita',
                  'Posterosseptal esquerda',
                  'Anterosseptal direita',
                  'Anterolateral esquerda'
                ],
                correctAnswer: 'Posterolateral direita',
                explanation: 'O achado de transição tardia (V4) com delta negativa em D3 corresponde a via posterolateral direita.',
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
    id: 'modulo-16',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 16 – Casos Clínicos e Revisão 3 - "Testando seus conhecimentos em arritmias"',
    description: 'Terceira revisão focada em arritmias',
    order: 16,
    lessons: [
      {
        id: 'm16l1',
        moduleId: 'modulo-16',
        title: 'Casos Clínicos e Revisão 3',
        type: 'video',
        order: 1,
        duration: '45 min',
        content: {
          description: 'Revisão com foco em arritmias'
        }
      },
      {
        id: 'm16l2',
        moduleId: 'modulo-16',
        title: 'ECGs - Arritmias e vias acessórias',
        type: 'quiz',
        order: 2,
        content: {
          quiz: {
            id: 'quiz-ecgs-27',
            title: 'ECGs - Arritmias e vias acessórias',
            description: 'Revisão de arritmias e síndromes de pré-excitação',
            passingScore: 80,
            timeLimit: 30,
            questions: [
              {
                id: 'ecg27-q1',
                question: 'Nesta taquicardia em paciente com WPW:',
                type: 'multiple_choice',
                options: [
                  'TRNAV ortodômica',
                  'TRNAV antidrômica',
                  'FA com condução pela via',
                  'Taquicardia atrial'
                ],
                correctAnswer: 0,
                explanation: 'QRS estreito em WPW = TRNAV ortodômica.',
                points: 25
              },
              {
                id: 'ecg27-q2',
                question: 'FA com via acessória rápida pode causar:',
                type: 'multiple_choice',
                options: [
                  'Bradicardia',
                  'Fibrilação ventricular',
                  'Bloqueio AV',
                  'Parada sinusal'
                ],
                correctAnswer: 1,
                explanation: 'Via rápida pode degenerar FA em FV.',
                points: 20
              }
            ]
          }
        }
      },
      {
        id: 'm16l3',
        moduleId: 'modulo-16',
        title: 'ECGs – Revisão geral',
        type: 'quiz',
        order: 3,
        content: {
          quiz: {
            id: 'quiz-ecgs-28',
            title: 'ECGs – Revisão geral',
            description: 'Revisão geral: arritmias complexas',
            passingScore: 80,
            timeLimit: 35,
            questions: [
              {
                id: 'ecg28-q1',
                question: 'Este traçado complexo apresenta:',
                type: 'multiple_choice',
                options: [
                  'TV sustentada',
                  'FA com resposta rápida',
                  'Flutter com condução variável',
                  'Polimorfismo ventricular'
                ],
                correctAnswer: 3,
                explanation: 'Morfologia variável = polimorfismo ventricular.',
                points: 25
              },
              {
                id: 'ecg28-q2',
                question: 'A conduta mais apropriada seria:',
                type: 'multiple_choice',
                options: [
                  'Amiodarona IV',
                  'Cardioversão elétrica',
                  'Adenosina IV',
                  'Observação'
                ],
                correctAnswer: 1,
                explanation: 'Arritmia instabilizada requer cardioversão elétrica.',
                points: 20
              }
            ]
          }
        }
      },
      {
        id: 'm16l4',
        moduleId: 'modulo-16',
        title: 'Questionário do Módulo 16',
        type: 'quiz',
        order: 4,
        content: {
          quiz: {
            id: 'quiz-m16',
            title: 'Avaliação - Módulo 16',
            description: 'Revisão sobre arritmias',
            passingScore: 80,
            timeLimit: 30,
            questions: [
              {
                id: 'q1m16',
                question: 'Em relação aos critérios e algoritmos eletrocardiográficos para o diagnóstico de taquicardia ventricular (TV), assinale a INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'A presença de dissociação atrioventricular é altamente sugestiva de TV.',
                  'É praticamente impossível diferenciar TV de TRAV antidrômica.',
                  'Os sintomas e o estado hemodinâmico do paciente são extremamente úteis no diagnóstico diferencial entre TV e TSV. Presença de hipotensão, dor torácica e rebaixamento do nível de consciência corroboram para o diagnóstico de TV.',
                  'No departamento de emergência o diagnóstico preciso de uma taquicardia de QRS largo não é tão importante para a tomada de decisão imediata. Em pacientes instáveis, podemos assumir o diagnóstico de TV e proceder a CVE sincronizada imediatamente.'
                ],
                correctAnswer: 'Os sintomas e o estado hemodinâmico do paciente são extremamente úteis no diagnóstico diferencial entre TV e TSV. Presença de hipotensão, dor torácica e rebaixamento do nível de consciência corroboram para o diagnóstico de TV.',
                explanation: 'O diagnóstico diferencial entre TV e TSV deve ser baseado em critérios eletrocardiográficos. Sintomas ajudam na decisão terapêutica, mas não auxiliam no diagnóstico diferencial das taquicardias de QRS largo.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q2m16',
                question: 'Todos os critérios abaixo sugerem TV, EXCETO:',
                type: 'multiple_choice',
                options: [
                  'Batimento de captura.',
                  'Concordância precordial negativa.',
                  'Intervalo RS > 100 ms em qualquer derivação precordial.',
                  'Vi/Vt > 1.'
                ],
                correctAnswer: 'Vi/Vt > 1.',
                explanation: 'Vi/Vt > 1 sugere taquicardia supraventricular. No algoritmo de Vereckei o Vi/Vt < 1 sugere TV.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q3m16',
                question: 'Sobre as bradicardias, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'A síndrome bradi-taqui é uma forma de apresentação da doença do nó sinusal.',
                  'O BSA de 3º grau é observado no ECG como um ritmo de escape.',
                  'O BAV de 2º grau tipo II pode apresentar prolongamento progressivo do intervalo PR e o sítio de bloqueio geralmente é nodal.',
                  'No BAV avançado a condução AV é ≥ 3:1.'
                ],
                correctAnswer: 'O BAV de 2º grau tipo II pode apresentar prolongamento progressivo do intervalo PR e o sítio de bloqueio geralmente é nodal.',
                explanation: 'O BAV de 2º grau tipo II não apresenta alongamento progressivo do PR; trata-se de bloqueio súbito e geralmente infranodal (His-Purkinje), de pior prognóstico.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q4m16',
                question: 'São causas de inversão de onda T, exceto:',
                type: 'multiple_choice',
                options: [
                  'Cardiomiopatias.',
                  'Miocardite.',
                  'Isquemia aguda como achado primário e isolado.',
                  'Hiperventilação.'
                ],
                correctAnswer: 'Isquemia aguda como achado primário e isolado.',
                explanation: 'A inversão de onda T pode estar presente em múltiplas condições, mas no contexto de uma síndrome coronária aguda é geralmente uma alteração pós-isquêmica ou de reperfusão.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q5m16',
                question: 'Sobre taquicardias de complexo QRS estreito, assinale a alternativa correta:',
                type: 'multiple_choice',
                options: [
                  'Ondas P invisíveis são patognomônicas de taquicardia por reentrada nodal.',
                  'Frequência ventricular mais elevada que a frequência atrial é patognomônica de TV, logo, só podemos estar diante de uma taquicardia ventricular fascicular.',
                  'As taquicardias de RP longo são: taquicardia atrial, taquicardia de Coumel e TRN atípica.',
                  'Diante de uma taquicardia com RP > 70 ms, a taquicardia por reentrada AV não é uma opção por ter RP longo.'
                ],
                correctAnswer: 'As taquicardias de RP longo são: taquicardia atrial, taquicardia de Coumel e TRN atípica.',
                explanation: 'A taquicardia atrial, a taquicardia de Coumel e a TRN atípica geralmente se manifestam com RP longo.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q6m16',
                question: 'Sobre segmento ST-T, é incorreto afirmar:',
                type: 'multiple_choice',
                options: [
                  'O cálculo do QTc, pela fórmula de Bazzet é fidedigno para frequências cardíacas que variam entre 40 a 110 bpm.',
                  'O uso de derivações elevadas pode desmascarar a síndrome de Brugada e fechar diagnóstico.',
                  'O QT pode ser prolongado por antiarrítmicos, antipsicóticos e antibióticos.',
                  'Na medida do intervalo QT, deve-se excluir a onda U.'
                ],
                correctAnswer: 'O cálculo do QTc, pela fórmula de Bazzet é fidedigno para frequências cardíacas que variam entre 40 a 110 bpm.',
                explanation: 'A fórmula de Bazett é menos precisa fora da faixa de 60–100 bpm, podendo superestimar ou subestimar o QTc.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q7m16',
                question: 'Sobre as extrassístoles ventriculares, assinale a alternativa correta:',
                type: 'multiple_choice',
                options: [
                  'Sempre indicam cardiopatia estrutural grave.',
                  'Quando muito frequentes, podem causar disfunção ventricular.',
                  'São sempre patológicas em pacientes jovens.',
                  'Apresentam QRS estreito, porém com morfologia diferente do batimento sinusal.'
                ],
                correctAnswer: 'Quando muito frequentes, podem causar disfunção ventricular.',
                explanation: 'Embora muitas vezes benignas, as extrassístoles ventriculares frequentes podem levar à taquicardiomiopatia.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q8m16',
                question: 'Qual das alternativas descreve corretamente as características da Torsades de Pointes?',
                type: 'multiple_choice',
                options: [
                  'TV polimórfica associada a intervalo QT curto.',
                  'Associada ao prolongamento do QT, com QRS "girando" em torno da linha de base.',
                  'Sempre sustentada e de longa duração.',
                  'Não está relacionada a pós-potenciais precoces.'
                ],
                correctAnswer: 'Associada ao prolongamento do QT, com QRS "girando" em torno da linha de base.',
                explanation: 'A Torsades de Pointes é uma forma de TV polimórfica relacionada ao QT longo, caracterizada por QRS de amplitude variável que parecem "torcer" ao redor da linha de base. É frequentemente precedida por ciclos curto-longo-curto e pode evoluir para FV.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q9m16',
                question: 'Sobre a disfunção do nó sinusal (DNS), assinale a alternativa correta.',
                type: 'multiple_choice',
                options: [
                  'A principal causa da DNS é a degeneração idiopática do nó sinusal, geralmente relacionada ao envelhecimento.',
                  'As manifestações eletrocardiográficas da DNS limitam-se à bradicardia sinusal persistente.',
                  'O bloqueio atrioventricular de 3º grau é considerado manifestação típica da DNS.',
                  'A síndrome bradi-taqui não faz parte do espectro clínico da DNS.'
                ],
                correctAnswer: 'O bloqueio atrioventricular de 3º grau é considerado manifestação típica da DNS.',
                explanation: 'A DNS é frequentemente causada por degeneração idiopática do nó sinusal, especialmente em idosos. Suas manifestações eletrocardiográficas incluem bradicardia sinusal, bloqueio sinoatrial, incompetência cronotrópica, paradas sinusais e síndrome bradi-taqui. O BAVT não faz parte do espectro da DNS',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q10m16',
                question: 'Quanto à classificação das taquicardias ventriculares (TV), é correto afirmar:',
                type: 'multiple_choice',
                options: [
                  'Toda TV monomórfica é sustentada.',
                  'TV não sustentada dura menos de 30 segundos.',
                  'TV polimórfica ocorre apenas em corações estruturalmente normais.',
                  'Instabilidade hemodinâmica não interfere na classificação.'
                ],
                correctAnswer: 'TV não sustentada dura menos de 30 segundos.',
                explanation: 'A TV é classificada por duração (sustentada > 30 s ou com instabilidade; não sustentada < 30 s), morfologia (monomórfica ou polimórfica) e impacto hemodinâmico (estável ou instável).',
                points: 3,
                difficulty: 'medium'
              }
            ]
          }
        }
      }
    ]
  },
  {
    id: 'modulo-17',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 17 – Doenças Clínicas',
    description: 'ECG em doenças sistêmicas',
    order: 17,
    lessons: [
      {
        id: 'm17l1',
        moduleId: 'modulo-17',
        title: 'Doenças clínicas 1',
        type: 'video',
        order: 1,
        duration: '35 min',
        content: {
          description: 'ECG em doenças metabólicas e sistêmicas - parte 1'
        }
      },
      {
        id: 'm17l2',
        moduleId: 'modulo-17',
        title: 'Doenças clínicas 2',
        type: 'video',
        order: 2,
        duration: '35 min',
        content: {
          description: 'ECG em doenças metabólicas e sistêmicas - parte 2'
        }
      },
      {
        id: 'm17l3',
        moduleId: 'modulo-17',
        title: 'ECGs - Doenças clínicas',
        type: 'quiz',
        order: 3,
        content: {
          quiz: {
            id: 'quiz-ecgs-29',
            title: 'ECGs - Doenças clínicas',
            description: 'ECG em doenças metabólicas e sistêmicas',
            passingScore: 70,
            timeLimit: 25,
            questions: [
              {
                id: 'ecg29-q1',
                question: 'Este padrão de onda T sugere:',
                type: 'multiple_choice',
                options: [
                  'Hipocalemia',
                  'Hipercalemia',
                  'Hipocalcemia',
                  'Hipermagnesia'
                ],
                correctAnswer: 1,
                explanation: 'Ondas T apiculadas e simétricas = hipercalemia.',
                points: 15
              },
              {
                id: 'ecg29-q2',
                question: 'Na hipotermia severa podemos observar:',
                type: 'multiple_choice',
                options: [
                  'Ondas J de Osborn',
                  'QT prolongado',
                  'Bradicardia',
                  'Todas as anteriores'
                ],
                correctAnswer: 3,
                explanation: 'Hipotermia: ondas J, QT longo, bradicardia.',
                points: 15
              }
            ]
          }
        }
      },
      {
        id: 'm17l4',
        moduleId: 'modulo-17',
        title: 'Questionário do Módulo 17',
        type: 'quiz',
        order: 4,
        content: {
          quiz: {
            id: 'quiz-m17',
            title: 'Avaliação - Módulo 17',
            description: 'Teste sobre ECG em doenças clínicas',
            passingScore: 70,
            timeLimit: 20,
            questions: [
              {
                id: 'q1m17',
                question: 'No tromboembolismo pulmonar, diversos achados eletrocardiográficos podem estar presentes. Assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'O padrão S1Q3T3 é altamente sensível e está presente em quase todos os casos.',
                  'O achado mais frequente é taquicardia sinusal.',
                  'O bloqueio de ramo esquerdo é característico do TEP.',
                  'O infradesnivelamento difuso do ST é o achado mais típico.'
                ],
                correctAnswer: 'O achado mais frequente é taquicardia sinusal.',
                explanation: 'No TEP, a alteração mais comum é a taquicardia sinusal. O padrão clássico S1Q3T3 pode estar presente, mas é pouco sensível. Outros achados incluem BRD, desvio de eixo para a direita e inversões de onda T em precordiais direitas.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q2m17',
                question: 'Qual alteração é mais típica da hipercalemia no ECG?',
                type: 'multiple_choice',
                options: [
                  'Onda T apiculada, simétrica, de base estreita.',
                  'Onda U proeminente.',
                  'QT longo com ST retificado.',
                  'Supradesnivelamento difuso do ST.'
                ],
                correctAnswer: 'Onda T apiculada, simétrica, de base estreita.',
                explanation: 'A hipercalemia evolui com onda T apiculada, achatamento da onda P, alargamento progressivo do QRS e pode evoluir para padrão sinusoidal. Arritmias malignas, FV e assistolia podem ocorrer.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q3m17',
                question: 'No tamponamento cardíaco, qual achado eletrocardiográfico pode estar presente?',
                type: 'multiple_choice',
                options: [
                  'Alternância elétrica do QRS.',
                  'Onda delta.',
                  'Onda P apiculada.',
                  'Bloqueio AV de 3º grau.'
                ],
                correctAnswer: 'Alternância elétrica do QRS.',
                explanation: 'O tamponamento pode cursar com alternância elétrica dos complexos QRS, devido ao balanço do coração dentro do derrame pericárdico, além de taquicardia sinusal e baixa voltagem difusa.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q4m17',
                question: 'Na pericardite aguda, qual é o achado mais específico no ECG?',
                type: 'multiple_choice',
                options: [
                  'Onda T apiculada.',
                  'Infradesnivelamento difuso do segmento ST.',
                  'Infradesnivelamento do segmento PR.',
                  'Onda U aumentada.'
                ],
                correctAnswer: 'Infradesnivelamento do segmento PR.',
                explanation: 'O infradesnivelamento do PR é bastante específico, refletindo inflamação atrial. Associado ao supradesnivelamento difuso do ST e ao sinal de Spodick, ajuda a diferenciar da síndrome coronariana aguda.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q5m17',
                question: 'Qual método auxilia a diferenciar pericardite de repolarização precoce no ECG?',
                type: 'multiple_choice',
                options: [
                  'Fórmula de 4 variáveis.',
                  'Razão ST/T em V6 > 0,25.',
                  'Presença de onda delta.',
                  'Cálculo do intervalo HV.'
                ],
                correctAnswer: 'Razão ST/T em V6 > 0,25.',
                explanation: 'Na pericardite, a razão ST/T em V6 > 0,25 é sugestiva, enquanto valores menores favorecem repolarização precoce. O sinal de Spodick também é um marcador útil.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q6m17',
                question: 'No hipotireoidismo, qual achado eletrocardiográfico pode estar presente?',
                type: 'multiple_choice',
                options: [
                  'Taquicardia sinusal.',
                  'QTc curto.',
                  'Baixa voltagem do QRS.',
                  'Onda T apiculada.'
                ],
                correctAnswer: 'Baixa voltagem do QRS.',
                explanation: 'O hipotireoidismo pode cursar com baixa voltagem, bradicardia sinusal, inversão da onda T, bloqueios AV e prolongamento do QTc, além de derrame pericárdico em até 25% dos casos.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q7m17',
                question: 'No hipertireoidismo, qual arritmia está frequentemente associada?',
                type: 'multiple_choice',
                options: [
                  'Fibrilação atrial.',
                  'Bloqueio AV total.',
                  'Bradicardia sinusal.',
                  'Dissociação AV.'
                ],
                correctAnswer: 'Fibrilação atrial.',
                explanation: 'A fibrilação atrial ocorre em até 22% dos casos de hipertireoidismo, sendo mais comum em idosos. A alteração mais frequente, contudo, é a taquicardia sinusal.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q8m17',
                question: 'Qual efeito eletrocardiográfico pode ser observado em pacientes em uso de sotalol?',
                type: 'multiple_choice',
                options: [
                  'Onda U aumentada.',
                  'QTc prolongado.',
                  'Onda P bífida.',
                  'Infradesnivelamento do PR.'
                ],
                correctAnswer: 'QTc prolongado.',
                explanation: 'O sotalol prolonga o QTc por bloqueio dos canais de potássio, podendo causar Torsades de Pointes em até 2% dos pacientes. Além disso, reduz a FC e pode provocar BAVs.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q9m17',
                question: 'Qual é o achado típico de intoxicação por betabloqueador no ECG?',
                type: 'multiple_choice',
                options: [
                  'Onda T apiculada.',
                  'Bradicardia sinusal.',
                  'Taquicardia supraventricular.',
                  'Prolongamento de QT.'
                ],
                correctAnswer: 'Bradicardia sinusal.',
                explanation: 'A intoxicação por betabloqueadores geralmente leva a bradicardia sinusal e bloqueios AV de variados graus. O tratamento pode exigir medidas como glucagon e suporte avançado.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q10m17',
                question: 'Qual das classes abaixo NÃO está associada ao prolongamento do intervalo QT e risco de Torsades de Pointes?',
                type: 'multiple_choice',
                options: [
                  'Antiarrítmicos classe Ia e III (ex.: quinidina, sotalol).',
                  'Antibióticos macrolídeos e fluoroquinolonas.',
                  'Neurolépticos (ex.: haloperidol, clorpromazina).',
                  'Betabloqueadores (ex.: propranolol, metoprolol).'
                ],
                correctAnswer: 'Betabloqueadores (ex.: propranolol, metoprolol).',
                explanation: 'Diversas drogas podem prolongar o QT e predispor à Torsades de Pointes, como antiarrítmicos (Ia e III), antibióticos (macrolídeos, fluoroquinolonas), antidepressivos tricíclicos e neurolépticos. Os betabloqueadores não causam aumento do QT — eles podem levar a bradicardia ou bloqueios AV, mas não estão associados a prolongamento significativo do intervalo QT.',
                points: 4,
                difficulty: 'medium'
              }
            ]
          }
        }
      }
    ]
  },
  {
    id: 'modulo-18',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 18 – Canalopatias e Cardiomiopatias',
    description: 'ECG em canalopatias e cardiomiopatias',
    order: 18,
    lessons: [
      {
        id: 'm18l1',
        moduleId: 'modulo-18',
        title: 'Canalopatias',
        type: 'video',
        order: 1,
        duration: '35 min',
        content: {
          description: 'Síndrome de Brugada, QT longo e outras canalopatias'
        }
      },
      {
        id: 'm18l2',
        moduleId: 'modulo-18',
        title: 'Cardiomiopatias',
        type: 'video',
        order: 2,
        duration: '35 min',
        content: {
          description: 'ECG nas cardiomiopatias dilatada, hipertrófica e restritiva'
        }
      },
      {
        id: 'm18l3',
        moduleId: 'modulo-18',
        title: 'ECGs - Canalopatias e cardiomiopatias',
        type: 'quiz',
        order: 3,
        content: {
          quiz: {
            id: 'quiz-ecgs-30',
            title: 'ECGs - Canalopatias e cardiomiopatias',
            description: 'Reconheça padrões de canalopatias e cardiomiopatias',
            passingScore: 75,
            timeLimit: 30,
            questions: [
              {
                id: 'ecg30-q1',
                question: 'Este padrão de ECG é típico de:',
                type: 'multiple_choice',
                options: [
                  'Síndrome de Brugada',
                  'QT longo congênito',
                  'Cardiomiopatia hipertrófica',
                  'DAVD'
                ],
                correctAnswer: 0,
                explanation: 'Supra de ST côncavo em V1-V3 = Brugada.',
                points: 20
              },
              {
                id: 'ecg30-q2',
                question: 'Na cardiomiopatia hipertrófica podemos encontrar:',
                type: 'multiple_choice',
                options: [
                  'Ondas Q profundas',
                  'SVE + alterações de ST-T',
                  'Inversão de T apical',
                  'Todas as anteriores'
                ],
                correctAnswer: 3,
                explanation: 'MCH pode apresentar todos esses achados.',
                points: 20
              }
            ]
          }
        }
      },
      {
        id: 'm18l4',
        moduleId: 'modulo-18',
        title: 'Questionário do Módulo 18',
        type: 'quiz',
        order: 4,
        content: {
          quiz: {
            id: 'quiz-m18',
            title: 'Avaliação - Módulo 18',
            description: 'Teste sobre canalopatias e cardiomiopatias',
            passingScore: 75,
            timeLimit: 25,
            questions: [
              {
                id: 'q1m18',
                question: 'Quais são as alterações eletrocardiográficas mais frequentes na cardiomiopatia chagásica crônica?',
                type: 'multiple_choice',
                options: [
                  'Bloqueio de ramo direito, extrassístoles ventriculares, baixa voltagem do QRS e graus variados de bloqueio AV.',
                  'Intervalo QT longo, alternância da onda T e inversão de T em precordiais direitas.',
                  'Apenas bloqueio de ramo esquerdo e taquicardia supraventricular.',
                  'Ondas delta e encurtamento do intervalo PR.'
                ],
                correctAnswer: 'Bloqueio de ramo direito, extrassístoles ventriculares, baixa voltagem do QRS e graus variados de bloqueio AV.',
                explanation: 'Na cardiomiopatia chagásica crônica, os achados mais comuns incluem graus variados de bloqueio AV, BRD (muitas vezes associado a BDAS), extrassístoles ventriculares, baixa voltagem no plano frontal e áreas eletricamente inativas.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q2m18',
                question: 'Sobre a onda épsilon na cardiomiopatia arritmogênica, é correto afirmar:',
                type: 'multiple_choice',
                options: [
                  'Está presente em até 80% dos pacientes e é melhor visualizada em derivações inferiores.',
                  'Representa a despolarização tardia de miócitos doentes no ventrículo direito, sendo melhor vista nas precordiais direitas.',
                  'É um achado inespecífico, sem relação diagnóstica.',
                  'Está sempre associada ao bloqueio de ramo esquerdo.'
                ],
                correctAnswer: 'Representa a despolarização tardia de miócitos doentes no ventrículo direito, sendo melhor vista nas precordiais direitas.',
                explanation: 'A onda épsilon representa pós-excitação de células doentes da região subtricuspídea do VD, é melhor identificada em V1–V3 e está presente em 10% a 35% dos casos de cardiomiopatia arritmogênica.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q3m18',
                question: 'Qual é a alteração eletrocardiográfica clássica da cardiomiopatia hipertrófica?',
                type: 'multiple_choice',
                options: [
                  'Onda delta e PR curto.',
                  'Onda Q profunda e estreita em adaga, especialmente em derivações inferolaterais.',
                  'Onda épsilon em V1–V3.',
                  'Supradesnivelamento difuso do segmento ST.'
                ],
                correctAnswer: 'Onda Q profunda e estreita em adaga, especialmente em derivações inferolaterais.',
                explanation: 'Na cardiomiopatia hipertrófica, um achado clássico é a onda Q em adaga — profunda, estreita e presente em derivações inferolaterais. Além disso, podem ocorrer sinais de sobrecarga ventricular esquerda e alterações secundárias da repolarização.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q4m18',
                question: 'Qual das alternativas corresponde a uma canalopatia?',
                type: 'multiple_choice',
                options: [
                  'Cardiomiopatia chagásica.',
                  'Cardiomiopatia hipertrófica.',
                  'Síndrome de Brugada.',
                  'Miocardite.'
                ],
                correctAnswer: 'Síndrome de Brugada.',
                explanation: 'As canalopatias são doenças hereditárias causadas por mutações em genes que codificam canais iônicos, predispondo a arritmias malignas. Exemplos incluem síndrome de Brugada, síndrome do QT longo, síndrome do QT curto e taquicardia ventricular catecolaminérgica.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q5m18',
                question: 'Sobre a síndrome do QT longo congênito, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O tipo 1 costuma ser desencadeado pelo exercício, especialmente natação.',
                  'O tipo 2 costuma ser desencadeado por estresse emocional ou estímulos auditivos súbitos.',
                  'O tipo 3 costuma ser desencadeado durante o sono ou repouso.',
                  'Todos os tipos apresentam baixo risco de eventos arrítmicos.'
                ],
                correctAnswer: 'Todos os tipos apresentam baixo risco de eventos arrítmicos.',
                explanation: 'Os subtipos da síndrome do QT longo têm desencadeantes típicos: tipo 1 – exercício (sobretudo natação), tipo 2 – estresse emocional ou estímulos auditivos, e tipo 3 – sono/repouso. Todos apresentam risco de síncope, arritmias ventriculares malignas (como Torsades de Pointes) e morte súbita.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q6m18',
                question: 'Qual é o achado eletrocardiográfico típico da síndrome de Brugada tipo 1?',
                type: 'multiple_choice',
                options: [
                  'Onda T negativa difusa em derivações inferiores.',
                  'Elevação do segmento ST ≥ 2 mm em V1–V3 em forma de cúpula, seguida de onda T negativa.',
                  'Padrão rSr\' em V1-V2 com QRS < 120 ms.',
                  'Onda Q profunda em D1 e aVL.'
                ],
                correctAnswer: 'Elevação do segmento ST ≥ 2 mm em V1–V3 em forma de cúpula, seguida de onda T negativa.',
                explanation: 'A síndrome de Brugada tipo 1 é diagnosticada pela elevação em cúpula do ST ≥ 2 mm em V1–V3, seguida de onda T negativa, ocorrendo espontaneamente ou após teste provocativo.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q7m18',
                question: 'São causas de padrão rSr\' em V1 e V2, EXCETO:',
                type: 'multiple_choice',
                options: [
                  'Pectus excavatum.',
                  'Padrão de Brugada tipo 2.',
                  'Síndrome de Toktsubo.',
                  'Posição alta dos eletrodos de V1 e V2.'
                ],
                correctAnswer: 'Síndrome de Toktsubo.',
                explanation: 'A síndrome de Takotsubo não causa padrão rSr\' em V1–V2 porque esse achado decorre de atraso na condução do ventrículo direito, típico de bloqueio de ramo direito incompleto ou variantes da normalidade. No Takotsubo, as alterações eletrocardiográficas refletem disfunção transitória do ventrículo esquerdo, manifestando-se principalmente como supradesnivelamento de ST, inversão profunda de ondas T e prolongamento do QTc, sem envolvimento primário da condução do VD.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q8m18',
                question: 'Na cardiomiopatia arritmogênica do ventrículo direito, qual é o achado eletrocardiográfico clássico?',
                type: 'multiple_choice',
                options: [
                  'Onda Épsilon em V1–V3.',
                  'Onda Q em adaga.',
                  'QT curto.',
                  'Supra de ST difuso.'
                ],
                correctAnswer: 'Onda Épsilon em V1–V3.',
                explanation: 'A onda Épsilon em V1–V3, acompanhada frequentemente de onda T negativa nas precordiais direitas, é um achado clássico e altamente sugestivo de cardiomiopatia arritmogênica do VD.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q9m18',
                question: 'Sobre as alterações eletrocardiográficas do coração de atleta, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'A bradicardia sinusal é frequente e geralmente fisiológica em indivíduos treinados.',
                  'O aumento de voltagem ventricular isolado, como o critério de Sokolow-Lyon, pode ocorrer sem significar cardiomiopatia.',
                  'O bloqueio AV de 1º grau e o bloqueio de ramo direito incompleto podem ser encontrados em atletas assintomáticos.',
                  'A presença de ondas Q profundas em adaga em derivações inferolaterais é um achado típico e benigno no coração de atleta.'
                ],
                correctAnswer: 'A presença de ondas Q profundas em adaga em derivações inferolaterais é um achado típico e benigno no coração de atleta.',
                explanation: 'Ondas Q em adaga em derivações inferolaterais são achado clássico da cardiomiopatia hipertrófica, e não do coração de atleta. No atleta, alterações comuns incluem bradicardia sinusal, bloqueios AV de baixo grau, bloqueio de ramo direito incompleto e critérios de voltagem isolados para sobrecarga ventricular.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q10m18',
                question: 'Sobre a repolarização precoce, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'É caracterizadO por elevação do ponto J ≥ 1 mm em duas ou mais derivações contíguas, com entalhe (notch) ou escavação (slur) na porção terminal do QRS.',
                  'É mais frequentemente observada em jovens, atletas e indivíduos afrodescendentes.',
                  'Sempre indica doença cardíaca estrutural subjacente e risco elevado de morte súbita.',
                  'Pode se apresentar com ondas T altas e assimétricas, associadas ao padrão de elevação do ponto J.'
                ],
                correctAnswer: 'Sempre indica doença cardíaca estrutural subjacente e risco elevado de morte súbita.',
                explanation: 'A repolarização precoce é geralmente um achado benigno, comum em jovens e atletas. Apenas em alguns contextos específicos — como em casos de síncope ou história familiar de morte súbita — pode assumir significado patológico, mas não implica obrigatoriamente doença estrutural cardíaca.',
                points: 4,
                difficulty: 'medium'
              }
            ]
          }
        }
      }
    ]
  },
  {
    id: 'modulo-19',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 19 – Problemas Técnicos e Trocas de Eletrodos',
    description: 'Identificação de artefatos e problemas técnicos',
    order: 19,
    lessons: [
      {
        id: 'm19l1',
        moduleId: 'modulo-19',
        title: 'Troca de eletrodos',
        type: 'video',
        order: 1,
        duration: '25 min',
        content: {
          description: 'Identificação de trocas de eletrodos'
        }
      },
      {
        id: 'm19l2',
        moduleId: 'modulo-19',
        title: 'Problemas técnicos',
        type: 'video',
        order: 2,
        duration: '25 min',
        content: {
          description: 'Artefatos e problemas técnicos no ECG'
        }
      },
      {
        id: 'm19l3',
        moduleId: 'modulo-19',
        title: 'Material: Trocas de eletrodos dos membros',
        type: 'material',
        order: 3,
        content: {
          description: 'Material sobre trocas de eletrodos',
          materials: [
            {
              id: 'mat15',
              title: 'Trocas de Eletrodos - Guia de Identificação',
              description: 'PDF com padrões de troca de eletrodos',
              fileUrl: '/materials/trocas-eletrodos.pdf',
              fileType: 'pdf',
              fileSize: 2200000
            }
          ]
        }
      },
      {
        id: 'm19l4',
        moduleId: 'modulo-19',
        title: 'ECGs - Trocas de eletrodos',
        type: 'quiz',
        order: 4,
        content: {
          quiz: {
            id: 'quiz-ecgs-31',
            title: 'ECGs - Trocas de eletrodos',
            description: 'Identifique trocas de eletrodos nos traçados',
            passingScore: 70,
            timeLimit: 20,
            questions: [
              {
                id: 'ecg31-q1',
                question: 'Este ECG apresenta troca de:',
                type: 'multiple_choice',
                options: [
                  'Braços (RA-LA)',
                  'Pernas (RL-LL)',
                  'Precordiais (V1-V2)',
                  'Não há troca'
                ],
                correctAnswer: 0,
                explanation: 'DI invertida sugere troca de braços.',
                points: 15
              },
              {
                id: 'ecg31-q2',
                question: 'A troca RA-LA resulta em:',
                type: 'multiple_choice',
                options: [
                  'Apenas DI invertida',
                  'DI negativa + aVR e aVL trocadas',
                  'Todas as derivações normais',
                  'Apenas precordiais alteradas'
                ],
                correctAnswer: 1,
                explanation: 'Troca RA-LA: DI-, aVR/aVL trocadas.',
                points: 15
              }
            ]
          }
        }
      },
      {
        id: 'm19l5',
        moduleId: 'modulo-19',
        title: 'Questionário do Módulo 19',
        type: 'quiz',
        order: 5,
        content: {
          quiz: {
            id: 'quiz-m19',
            title: 'Avaliação - Módulo 19',
            description: 'Teste sobre problemas técnicos e trocas de eletrodos',
            passingScore: 70,
            timeLimit: 20,
            questions: [
              {
                id: 'q1m19',
                question: 'No diagnóstico diferencial entre troca de eletrodos dos membros superiores e dextrocardia, qual achado favorece dextrocardia?',
                type: 'multiple_choice',
                options: [
                  'Onda P e QRS negativos em D1, positivos em aVR.',
                  'Onda R alta em V1 e V2, com redução progressiva da amplitude de V1 a V6.',
                  'Inversão de D2 e D3.',
                  'aVR invertendo com aVL.'
                ],
                correctAnswer: 'Onda R alta em V1 e V2, com redução progressiva da amplitude de V1 a V6.',
                explanation: 'Na dextrocardia, além do padrão de inversão em D1/aVR, observa-se R alta em V1-V2 e diminuição de amplitude até V6. Na simples troca de eletrodos, o plano horizontal mantém padrão normal.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q2m19',
                question: 'O posicionamento mais alto de V1 e V2 pode provocar qual alteração?',
                type: 'multiple_choice',
                options: [
                  'Padrão rsR\'.',
                  'Complexos QS.',
                  'Alargamento do QRS.',
                  'Prolongamento do intervalo QT.'
                ],
                correctAnswer: 'Padrão rsR\'.',
                explanation: 'Quando V1 e V2 são posicionados acima do 4º EIC, pode surgir padrão rsR\'.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q3m19',
                question: 'Qual troca de eletrodos pode provocar linha isoelétrica em D2?',
                type: 'multiple_choice',
                options: [
                  'Troca braço direito ↔ perna esquerda.',
                  'Troca braço direito ↔ perna direita.',
                  'Troca braço esquerdo ↔ perna direita.',
                  'Troca membros superiores ↔ membros inferiores.'
                ],
                correctAnswer: 'Troca braço direito ↔ perna direita.',
                explanation: 'Na troca BD-PD, D2 = 0 (isoelétrica), pois não há diferença de potencial entre BD e PE.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q4m19',
                question: 'Qual troca de eletrodos pode provocar linha isoelétrica em D3?',
                type: 'multiple_choice',
                options: [
                  'Troca braço direito ↔ braço esquerdo.',
                  'Troca braço esquerdo ↔ perna direita.',
                  'Troca braço direito ↔ perna direita.',
                  'Troca braço direito ↔ perna esquerda.'
                ],
                correctAnswer: 'Troca braço esquerdo ↔ perna direita.',
                explanation: 'Na troca BE-PD, D3 = 0 (isoelétrica), já que BE e PE passam a estar no mesmo polo elétrico.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q5m19',
                question: 'Qual troca de eletrodos pode provocar linha isoelétrica em D1?',
                type: 'multiple_choice',
                options: [
                  'Troca membros superiores ↔ membros inferiores.',
                  'Troca braço direito ↔ perna esquerda.',
                  'Troca braço direito ↔ perna direita.',
                  'Troca braço esquerdo ↔ perna direita.'
                ],
                correctAnswer: 'Troca membros superiores ↔ membros inferiores.',
                explanation: 'Quando os eletrodos dos MMSS são trocados com os MMII, D1 = 0 (isoelétrica).',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q6m19',
                question: 'Qual troca de eletrodos pode simular ritmo atrial ectópico?',
                type: 'multiple_choice',
                options: [
                  'Troca braço direito ↔ perna esquerda.',
                  'Troca braço esquerdo ↔ perna direita.',
                  'Troca membros superiores ↔ membros inferiores.',
                  'Troca perna direita ↔ perna esquerda.'
                ],
                correctAnswer: 'Troca braço direito ↔ perna esquerda.',
                explanation: 'A troca BD-PE pode gerar ondas P negativas em D1, D2 e D3, simulando ritmo atrial ectópico.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q7m19',
                question: 'O que é o sinal de Abdollah?',
                type: 'multiple_choice',
                options: [
                  'P maior em D2 do que em D1.',
                  'P maior em D1 do que em D2 após troca BE-PE.',
                  'P negativa em D3 por inversão.',
                  'Onda isoelétrica em D1.'
                ],
                correctAnswer: 'P maior em D1 do que em D2 após troca BE-PE.',
                explanation: 'O sinal de Abdollah ocorre na troca BE-PE, quando a onda P se apresenta mais ampla em D1 do que em D2, ao contrário do esperado.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q8m19',
                question: 'O que acontece quando trocamos os eletrodos da perna esquerda com a perna direita?',
                type: 'multiple_choice',
                options: [
                  'D2 e D3 ficam isoelétricos.',
                  'Não há alteração significativa no ECG.',
                  'Onda P negativa em D1.',
                  'Inversão entre aVR e aVL.'
                ],
                correctAnswer: 'Não há alteração significativa no ECG.',
                explanation: 'A troca PE-PD não altera as derivações, já que a perna direita é eletrodo neutro.',
                points: 3,
                difficulty: 'medium'
              }
            ]
          }
        }
      }
    ]
  },
  {
    id: 'modulo-20',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 20 – Casos Clínicos e Revisão 4 – "A Revisão Final"',
    description: 'Revisão final de todo o curso',
    order: 20,
    lessons: [
      {
        id: 'm20l1',
        moduleId: 'modulo-20',
        title: 'Casos Clínicos e Revisão 4',
        type: 'video',
        order: 1,
        duration: '50 min',
        content: {
          description: 'Revisão final com casos clínicos complexos'
        }
      },
      {
        id: 'm20l2',
        moduleId: 'modulo-20',
        title: 'ECGs – Revisão geral',
        type: 'quiz',
        order: 2,
        content: {
          quiz: {
            id: 'quiz-ecgs-32',
            title: 'ECGs – Revisão geral',
            description: 'Revisão final: integre todo o conhecimento do curso',
            passingScore: 85,
            timeLimit: 40,
            questions: [
              {
                id: 'ecg32-q1',
                question: 'Este ECG complexo apresenta:',
                type: 'multiple_choice',
                options: [
                  'FA + BRE + IAM anterior antigo',
                  'Flutter + BRD + SVE ativa',
                  'Ritmo sinusal + bifascicular + OCA inferior',
                  'TV polimórfica + QT longo'
                ],
                correctAnswer: 2,
                explanation: 'Análise sistemática: ritmo, condução, isquemia.',
                points: 30
              },
              {
                id: 'ecg32-q2',
                question: 'A prioridade terapêutica imediata é:',
                type: 'multiple_choice',
                options: [
                  'Angioplastia primária urgente',
                  'Marca-passo transitório',
                  'Anticoagulação plena',
                  'Observação clínica'
                ],
                correctAnswer: 0,
                explanation: 'OCA requer reperfusão urgente independente do bloqueio.',
                points: 25
              }
            ]
          }
        }
      },
      {
        id: 'm20l3',
        moduleId: 'modulo-20',
        title: 'Questionário do Módulo 20',
        type: 'quiz',
        order: 3,
        content: {
          quiz: {
            id: 'quiz-m20',
            title: 'Avaliação Final - Módulo 20: A Revisão Final',
            description: 'Avaliação final abrangente integrando todos os conhecimentos do curso Mestre do ECG',
            passingScore: 80,
            timeLimit: 60,
            questions: [
              {
                id: 'q1m20',
                question: 'Sobre as anormalidades atriais, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O índice de Morris é o principal critério de sobrecarga atrial esquerda, definido por onda P em V1 com porção negativa ≥ 40 ms e ≥ 1 mm de amplitude.',
                  'A sobrecarga atrial direita é diagnosticada pela onda P ≥ 2,5 mm em D2, D3 e aVF, ou componente positivo de V1 > 1,5 mm.',
                  'O bloqueio interatrial avançado é definido por onda P ≥ 120 ms em D2, D3 e aVF, com morfologia plus-minus.',
                  'A onda P ≥ 120 ms em D2, D3 e aVF é um critério específico e exclusivos de sobrecarga atrial esquerda.'
                ],
                correctAnswer: 'A onda P ≥ 120 ms em D2, D3 e aVF é um critério específico e exclusivos de sobrecarga atrial esquerda.',
                explanation: 'A onda P ≥ 120 ms em derivações inferiores não é exclusiva de sobrecarga atrial esquerda e pode indicar bloqueio interatrial. O diagnóstico de SAE deve considerar o índice de Morris, que é mais específico.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q2m20',
                question: 'Sobre os distúrbios de condução intraventriculares, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O bloqueio de ramo direito é caracterizado por QRS ≥ 120 ms, morfologia rsR\' em V1-V2 e onda S empastada em D1 e V6.',
                  'O bloqueio de ramo esquerdo clássico exige QRS ≥ 120 ms, ausência de ondas q em D1, V5 e V6 e onda R entalhada ou empastada em V5-V6.',
                  'O bloqueio divisional anterossuperior cursa com desvio do eixo para a esquerda (-45° a -90°) e morfologia qR em D1 e aVL.',
                  'O bloqueio divisional posteroinferior é comum e corresponde a desvio do eixo elétrico entre 0° e -90°.'
                ],
                correctAnswer: 'O bloqueio divisional posteroinferior é comum e corresponde a desvio do eixo elétrico entre 0° e -90°.',
                explanation: 'O bloqueio divisional posteroinferior é raro e caracteriza-se por desvio do eixo para a direita (90° a 180°), com padrão rS em D1-aVL e qR em D2-D3-aVF.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q3m20',
                question: 'Sobre as sobrecargas ventriculares no ECG, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'A sobrecarga ventricular esquerda pode ser diagnosticada pelos critérios de Sokolow-Lyon (S em V1 + R em V5/V6 > 35 mm) ou Cornell (S de V3 + R de aVL > 28 mm em homens e > 20 mm em mulheres).',
                  'O padrão de strain ventricular esquerdo é definido por infradesnivelamento de ST com onda T negativa e simétrica em D1, aVL, V5 e V6.',
                  'A sobrecarga ventricular direita pode ser sugerida por R em V1 > 7 mm ou eixo elétrico desviado para a direita (> +110°).',
                  'O critério de Peguero-Lo Presti pode ser utilizado para diagnostico de sobrecarga ventricular direita.'
                ],
                correctAnswer: 'O critério de Peguero-Lo Presti pode ser utilizado para diagnostico de sobrecarga ventricular direita.',
                explanation: 'O critério de Peguero-Lo Presti é utilizado no diagnóstico de sobrecraga ventricular esquerda.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q4m20',
                question: 'Sobre os sinais eletrocardiográficos da oclusão coronária aguda, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O supradesnivelamento de ST ≥ 1 mm em duas derivações contíguas (ou valores específicos em V2–V3 conforme sexo e idade) é critério clássico para OCA.',
                  'A presença de ondas Q patológicas em duas derivações contíguas confirma o diagnóstico de OCA.',
                  'O infradesnivelamento recíproco do ST em derivações opostas é altamente específico para OCA.',
                  'O diagnóstico de OCA envolve outros sinais além do supradesnivelamento de ST, como os padrões de de Winter, Aslanger, divergência precordial, entre outros.'
                ],
                correctAnswer: 'A presença de ondas Q patológicas em duas derivações contíguas confirma o diagnóstico de OCA.',
                explanation: 'Ondas Q patológicas indicam necrose ou fibrose e podem surgir horas após o início do evento, mas não confirmam, sozinhas, OCA.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q5m20',
                question: 'Em relação ao diagnóstico diferencial do supradesnivelamento do segmento ST, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'A pericardite aguda cursa com supradesnivelamento difuso, infradesnivelamento do PR e sinal de Spodick.',
                  'A repolarização precoce apresenta supradesnivelamento estável, ondas T positivas de grande amplitude e entalhe (notch) no final do QRS.',
                  'O aneurisma ventricular esquerdo apresenta supradesnivelamento persistente associado a ondas Q patológicas.',
                  'O supradesnivelamento com morfologia côncava é um critério confiável para excluir OCA.'
                ],
                correctAnswer: 'O supradesnivelamento com morfologia côncava é um critério confiável para excluir OCA.',
                explanation: 'A morfologia côncava do ST não é suficiente para descartar OCA. Estudos mostram que até 40% dos infartos da DA podem ter supra côncavo. O diagnóstico deve considerar o contexto clínico, a evolução temporal e sinais recíprocos.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q6m20',
                question: 'Sobre as alterações da onda T no contexto de isquemia, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'Ondas T hiperagudas são largas, simétricas e de grande amplitude, surgindo minutos após a OCA.',
                  'A inversão da onda T pós-isquêmica ocorre após a reperfusão ou nas fases evolutivas do infarto.',
                  'Onda T "plus-minus" ou bifásica em V2-V3 é típica do padrão de Wellens, associado à suboclusão da DA proximal.',
                  'Na hipercalemia, as ondas T se tornam achatadas e com base larga.'
                ],
                correctAnswer: 'Na hipercalemia, as ondas T se tornam achatadas e com base larga.',
                explanation: 'Na hipercalemia, as ondas T são apiculadas, estreitas e pontiagudas — não achatadas.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q7m20',
                question: 'Sobre as bradiarritmias, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O BAV de 1º grau se caracteriza por intervalo PR > 200 ms, geralmente benigno.',
                  'O BAV de 2º grau Mobitz II ocorre frequentemente ao nível do nó AV e raramente progride para BAVT.',
                  'A disfunção do nó sinusal pode se manifestar como bradicardia sinusal, bloqueio sinoatrial, pausas sinusais e síndrome bradi-taqui.',
                  'A DNS pode ser causada tanto por fatores intrínsecos (fibrose degenerativa, doença de Chagas, amiloidose) quanto extrínsecos (fármacos, distúrbios eletrolíticos, hipotermia).'
                ],
                correctAnswer: 'O BAV de 2º grau Mobitz II ocorre frequentemente ao nível do nó AV e raramente progride para BAVT.',
                explanation: 'O Mobitz II ocorre tipicamente abaixo do nó AV (His ou infra-His) e tem pior prognóstico, frequentemente evoluindo para BAVT.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q8m20',
                question: 'Sobre o diagnóstico diferencial das taquicardias supraventriculares, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'A FA apresenta ritmo irregularmente irregular, ausência de ondas P e presença de ondas f.',
                  'O flutter atrial típico apresenta ondas F em "dente de serra" nas derivações inferiores.',
                  'A TRN típica pode cursar com onda P retrógrada, visível ao final do QRS como pseudo-r\' em V1 ou pseudo-s em derivações inferiores.',
                  'A taquicardia juncional apresenta sempre ondas P visíveis antes de cada QRS.'
                ],
                correctAnswer: 'A taquicardia juncional apresenta sempre ondas P visíveis antes de cada QRS.',
                explanation: 'Na taquicardia juncional, as ondas P geralmente estão ausentes, retrógradas ou simultâneas ao QRS, e não claramente visíveis antes dele.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q9m20',
                question: 'Sobre as manifestações eletrocardiográficas da hipotermia, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'A presença de ondas J (Osborn) é característica, mas não exclusiva da hipotermia.',
                  'Pode ocorrer prolongamento dos intervalos PR, QRS e QTc.',
                  'Bradicardia sinusal é um dos achados mais comuns, principalmente em graus moderados ou graves de hipotermia.',
                  'As ondas J têm implicações prognósticas graves e indicam  evolução para fibrilação ventricular.'
                ],
                correctAnswer: 'As ondas J têm implicações prognósticas graves e indicam  evolução para fibrilação ventricular.',
                explanation: 'As ondas J de Osborn são características da hipotermia, mas não têm implicação prognóstica por si só. O risco arrítmico está mais relacionado ao grau da hipotermia.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q10m20',
                question: 'Sobre o fenômeno de Ashman, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'Ocorre após um intervalo RR longo seguido de intervalo RR curto, gerando condução aberrante.',
                  'A morfologia aberrante é mais comum em padrão de bloqueio de ramo direito, mas pode também ser de ramo esquerdo.',
                  'Pode ser confundido com extrassístoles ventriculares.',
                  'Indica doença do sistema de condução.'
                ],
                correctAnswer: 'Indica doença do sistema de condução.',
                explanation: 'O Ashman não resulta de lesão estrutural do sistema de condução, mas sim de uma aberrância funcional na condução intraventricular. Ele ocorre quando um batimento com intervalo RR longo é seguido de um batimento com intervalo RR curto, levando a um período refratário relativo em que o estímulo é conduzido de forma aberrante, frequentemente simulando um bloqueio de ramo direito.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'm20-q4',
                question: 'Taquicardia QRS largo 200bpm com dissociação AV. Conduta inicial mais apropriada:',
                type: 'multiple_choice',
                options: ['Adenosina IV', 'Amiodarona IV', 'Cardioversão elétrica', 'Manobra vagal'],
                correctAnswer: 'Cardioversão elétrica',
                explanation: 'TV com instabilidade hemodinâmica ou FC muito alta requer cardioversão elétrica imediata.',
                points: 20
              },
              {
                id: 'm20-q5',
                question: 'ECG com ondas T hiperagudas em V2-V5 sem supra ST evidente. Conduta:',
                type: 'multiple_choice',
                options: ['Alta hospitalar', 'Observação', 'Cateterismo urgente (possível OCA)', 'Ecocardiograma'],
                correctAnswer: 'Cateterismo urgente (possível OCA)',
                explanation: 'Ondas T hiperagudas são sinal precoce de OCA e requerem avaliação urgente para reperfusão.',
                points: 20
              },
              {
                id: 'm20-q6',
                question: 'Paciente com QTc = 520ms. Principal preocupação clínica:',
                type: 'multiple_choice',
                options: ['BAV avançado', 'Torsades de Pointes', 'FA', 'Bloqueios intraventriculares'],
                correctAnswer: 'Torsades de Pointes',
                explanation: 'QT longo (QTc >500ms) predispõe a Torsades de Pointes, arritmia ventricular potencialmente fatal.',
                points: 15
              },
              {
                id: 'm20-q7',
                question: 'ECG com DI negativa, aVR e aVL "trocadas". Causa mais provável:',
                type: 'multiple_choice',
                options: ['IAM', 'Troca de eletrodos RA-LA', 'BRE', 'Sobrecarga AE'],
                correctAnswer: 'Troca de eletrodos RA-LA',
                explanation: 'DI invertida com aVR/aVL "trocadas" é característico de troca dos eletrodos dos braços (RA-LA).',
                points: 15
              },
              {
                id: 'm20-q8',
                question: 'Hipercalemia grave pode causar:',
                type: 'multiple_choice',
                options: ['QT longo', 'Ondas T apiculadas', 'Ondas U proeminentes', 'Taquicardia sinusal'],
                correctAnswer: 'Ondas T apiculadas',
                explanation: 'Hipercalemia: ondas T apiculadas e simétricas são o sinal mais característico, progredindo para alargamento do QRS.',
                points: 15
              },
              {
                id: 'm20-q9',
                question: 'Supra ST côncavo em V1-V3 com padrão tipo 1 sugere:',
                type: 'multiple_choice',
                options: ['IAM anterior', 'Repolarização precoce', 'Síndrome de Brugada', 'Pericardite'],
                correctAnswer: 'Síndrome de Brugada',
                explanation: 'Padrão tipo 1 de Brugada: supra ST côncavo em V1-V3 com morfologia característica, indica risco de morte súbita.',
                points: 20
              },
              {
                id: 'm20-q10',
                question: 'Na análise sistemática do ECG, a sequência correta é:',
                type: 'multiple_choice',
                options: ['FC-Ritmo-Eixo-QRS-ST/T', 'Ritmo-FC-Eixo-Intervals-Morphologia-ST/T', 'Calibração-FC-Ritmo-Eixo-Intervals-QRS-ST/T', 'Eixo-FC-Ritmo-QRS-ST'],
                correctAnswer: 'Calibração-FC-Ritmo-Eixo-Intervals-QRS-ST/T',
                explanation: 'Sequência sistemática: 1)Calibração 2)FC 3)Ritmo 4)Eixo 5)Intervalos 6)Morfologia QRS 7)ST-T. Método essencial para não perder achados importantes.',
                points: 15
              }
            ]
          }
        }
      }
    ]
  },
  {
    id: 'modulo-21',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 21 - Próximos Passos',
    description: 'Conclusão do curso e próximos passos',
    order: 21,
    lessons: [
      {
        id: 'm21l1',
        moduleId: 'modulo-21',
        title: 'Treine ECG, Desafio ECG e Atualizações em ECG',
        type: 'video',
        order: 1,
        duration: '20 min',
        content: {
          description: 'Como continuar aprendendo ECG após o curso'
        }
      },
      {
        id: 'm21l2',
        moduleId: 'modulo-21',
        title: 'Conclusão do curso',
        type: 'video',
        order: 2,
        duration: '15 min',
        content: {
          description: 'Parabéns pela conclusão do curso!'
        }
      },
      {
        id: 'm21l3',
        moduleId: 'modulo-21',
        title: 'Avalie o curso',
        type: 'quiz',
        order: 3,
        content: {
          quiz: {
            id: 'quiz-avaliacao',
            title: 'Avaliação do Curso',
            description: 'Sua opinião é muito importante para nós!',
            passingScore: 0,
            timeLimit: 10,
            questions: [
              {
                id: 'q22',
                question: 'Como você avalia o curso Mestre do ECG?',
                type: 'multiple_choice',
                options: [
                  'Excelente',
                  'Muito Bom',
                  'Bom',
                  'Regular'
                ],
                correctAnswer: 0,
                explanation: 'Obrigado pela sua avaliação!',
                points: 5
              }
            ]
          }
        }
      }
    ]
  }
]