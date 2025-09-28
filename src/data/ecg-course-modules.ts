import { CourseModule } from '@/types/course'

// Módulos 6-10 do curso Mestre do ECG baseados nos arquivos Excel
export const additionalModules: CourseModule[] = [
  {
    id: 'modulo-6',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 6 – Complexo QRS – Bloqueios de Ramo',
    description: 'Bloqueios de ramo direito e esquerdo, associações de bloqueios',
    order: 6,
    lessons: [
      {
        id: 'm6l1',
        moduleId: 'modulo-6',
        title: 'Bloqueios de ramo',
        type: 'video',
        order: 1,
        duration: '30 min',
        content: {
          description: 'Fisiopatologia e diagnóstico dos bloqueios de ramo'
        }
      },
      {
        id: 'm6l2',
        moduleId: 'modulo-6',
        title: 'Material: Distúrbios de condução intraventricular (pdf)',
        type: 'material',
        order: 2,
        duration: '20 min',
        content: {
          description: 'Material de apoio sobre distúrbios de condução',
          materials: [
            {
              id: 'm6m1',
              title: 'Distúrbios de Condução Intraventricular',
              description: 'PDF com critérios diagnósticos dos bloqueios',
              fileUrl: '/materials/bloqueios-ramo.pdf',
              fileType: 'pdf',
              fileSize: 3072000
            }
          ]
        }
      },
      {
        id: 'm6l3',
        moduleId: 'modulo-6',
        title: 'ECGs - Bloqueios de ramo',
        type: 'video',
        order: 3,
        duration: '25 min',
        content: {
          description: 'Exercícios práticos de identificação de bloqueios básicos'
        }
      },
      {
        id: 'm6l4',
        moduleId: 'modulo-6',
        title: 'Associações de bloqueios',
        type: 'video',
        order: 4,
        duration: '30 min',
        content: {
          description: 'Bloqueios bifasciculares e trifasciculares'
        }
      },
      {
        id: 'm6l5',
        moduleId: 'modulo-6',
        title: 'ECGs - Associações de bloqueios',
        type: 'video',
        order: 5,
        duration: '30 min',
        content: {
          description: 'Casos avançados e associações de bloqueios'
        }
      },
      {
        id: 'm6-quiz',
        moduleId: 'modulo-6',
        title: 'Questionário do Módulo 6',
        type: 'quiz',
        order: 6,
        duration: '30 min',
        content: {
          description: 'Avaliação sobre bloqueios de ramo e associações de bloqueios',
          quiz: {
            id: 'quiz-modulo-6',
            title: 'Questionário do Módulo 6 - Bloqueios de Ramo e Associações de Bloqueios',
            description: 'Avaliação baseada no arquivo Excel: bloqueios de ramo, associações de bloqueios',
            passingScore: 70,
            timeLimit: 1800,
            questions: [
              {
                id: 'q1m6',
                question: 'São causas de padrão rSr\' em V1, exceto:',
                type: 'multiple_choice',
                options: [
                  'Bloqueio incompleto de ramo direito.',
                  'Variante da normalidade.',
                  'Posicionamento alto de V1 e V2.',
                  'Bloqueio de ramo esquerdo.'
                ],
                correctAnswer: 'Bloqueio de ramo esquerdo.',
                explanation: 'O padrão rSr\' em V1 pode ocorrer no bloqueio incompleto do ramo direito, em variantes da normalidade, no posicionamento alto de V1 e V2, em atletas e no pectus escavatum.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q2m6',
                question: 'Sobre o BRD, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'O QRS deve ter duração ≥ 120 ms, com morfologia rsR\' ou rSR\' em V1-V2.',
                  'O bloqueio de ramo direito desvia obrigatoriamente o eixo do QRS para a direita.',
                  'A presença de BRD inviabiliza a análise de alterações do segmento ST na suspeita de IAM.',
                  'O BRD ocorre frequentemente em corações normais e não se associa a mortalidade.'
                ],
                correctAnswer: 'O QRS deve ter duração ≥ 120 ms, com morfologia rsR\' ou rSR\' em V1-V2.',
                explanation: 'O diagnóstico de BRD exige QRS ≥ 120 ms, morfologia rsR\', rsR ou qR em V1-V2 e onda S alargada em D1 e V6; não há desvio obrigatório do eixo, e o BRD não interfere no diagnóstico de IAM, embora esteja associado a aumento de mortalidade quando ocorre após infarto.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q3m6',
                question: 'Sobre o BRE, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'O QRS é estreito (< 100 ms), com ondas q preservadas em D1, V5 e V6.',
                  'O diagnóstico exige QRS ≥ 120 ms, ausência de q em D1, V5-V6 e onda R alargada em derivações precordiais esquerdas.',
                  'O BRE não interfere na análise do segmento ST e no diagnóstico de infarto agudo.',
                  'O BRE é um achado comum em corações estruturalmente normais e não tem importância prognóstica.'
                ],
                correctAnswer: 'O diagnóstico exige QRS ≥ 120 ms, ausência de q em D1, V5-V6 e onda R alargada em derivações precordiais esquerdas.',
                explanation: 'O BRE cursa com QRS ≥ 120 ms, ausência de ondas q em derivações esquerdas, ondas R alargadas e entalhadas em D1, aVL, V5 e V6. O bloqueio altera secundariamente a repolarização e dificulta o diagnóstico de IAM, além de estar associado a maior mortalidade em portadores de cardiopatia estrutural.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q4m6',
                question: 'Em relação aos bloqueios de ramo, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O bloqueio intraventricular inespecífico é diagnosticado quando há QRS > 110 ms sem critérios de BRD ou BRE.',
                  'No BRD, o atraso ocorre no ventrículo direito, com onda R\' em V1-V2 e onda S empastada em D1 e V6.',
                  'No BRE, o atraso ocorre no ventrículo esquerdo, com perda da onda q em derivações laterais e onda R entalhada.',
                  'O bloqueio intraventricular inespecífico ocorre tipicamente em corações normais, sem associação a doença estrutural ou pior prognóstico.'
                ],
                correctAnswer: 'O bloqueio intraventricular inespecífico ocorre tipicamente em corações normais, sem associação a doença estrutural ou pior prognóstico.',
                explanation: 'O bloqueio intraventricular inespecífico ocorre em pacientes com alterações estruturais (fibrose, necrose, inflamação) e se associa a pior prognóstico, especialmente quando o QRS ≥ 130 ms, aumentando o risco de mortalidade cardiovascular.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q5m6',
                question: 'Sobre o BRE, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O diagnóstico requer QRS ≥ 120 ms e ausência de ondas q em D1, V5 e V6.',
                  'As ondas R em derivações esquerdas (D1, aVL, V5-V6) são tipicamente largas, entalhadas ou empastadas.',
                  'O BRE frequentemente ocorre em corações estruturalmente normais e não se associa a impacto prognóstico.',
                  'A repolarização ventricular no BRE é secundária, com ondas T opostas ao retardo terminal do QRS.'
                ],
                correctAnswer: 'O BRE frequentemente ocorre em corações estruturalmente normais e não se associa a impacto prognóstico.',
                explanation: 'O BRE raramente ocorre em corações estruturalmente normais, sendo geralmente associado a cardiopatias e, quando presente, pode indicar pior prognóstico, especialmente em pacientes com DAC ou insuficiência cardíaca.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q6m6',
                question: 'Em relação ao bloqueio bifascicular, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'O bloqueio bifascicular é um termo que descreve qualquer associação de BRD com bloqueio atrioventricular.',
                  'As combinações possíveis são: BRD + BDAS, BRD + BDPI e BDAS + BDPI (este último se manifesta como BRE).',
                  'O consenso da AHA/ACCF/HRS de 2009 recomenda o uso sistemático do termo bloqueio bifascicular, pois é mais preciso do que descrever cada bloqueio isoladamente.',
                  'O bloqueio bifascicular é sempre uma condição benigna e sem repercussão clínica.'
                ],
                correctAnswer: 'As combinações possíveis são: BRD + BDAS, BRD + BDPI e BDAS + BDPI (este último se manifesta como BRE).',
                explanation: 'O bloqueio bifascicular corresponde à combinação de dois bloqueios de fascículos do sistema de condução, geralmente envolvendo o BRD + BDAS, BRD + BDPI ou BDAS + BDPI (que se manifesta como BRE). O termo é questionado em diretrizes modernas, que recomendam descrever cada bloqueio individualmente, pois a nomenclatura pode ser imprecisa.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q7m6',
                question: 'Sobre as associações entre BRD e bloqueios divisionais, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'O BRD associado ao BDAS é a forma mais comum de bloqueio combinado, observado em cerca de 1% dos pacientes.',
                  'O BRD associado ao BDPI é extremamente comum e representa a maioria dos bloqueios combinados.',
                  'O BRD associado ao BDAS nunca ocorre em pacientes com DAC ou hipertensão arterial.',
                  'O BRD associado ao BDPI se manifesta com desvio do eixo para a esquerda entre -60° e -120°.'
                ],
                correctAnswer: 'O BRD associado ao BDAS é a forma mais comum de bloqueio combinado, observado em cerca de 1% dos pacientes.',
                explanation: 'O BRD + BDAS é a associação mais frequente, com prevalência próxima de 1%, frequentemente associada a DAC, hipertensão arterial, miocardite chagásica e doença de Lev-Lenègre. Já o BRD + BDPI é raro, cursa com desvio de eixo para a direita (100°-135°) e geralmente indica doença extensa do sistema de condução, com maior risco de evolução para bloqueios AV.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q8m6',
                question: 'Em relação ao sistema de condução intraventricular, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O sistema trifascicular é composto pelo ramo direito e pelos fascículos anterossuperior e posteroinferior do ramo esquerdo.',
                  'O conceito de trifascicularidade foi introduzido por Rosenbaum na publicação "Los Hemibloqueos" em 1968.',
                  'Estudos anatômicos descreveram um possível terceiro fascículo no ramo esquerdo, chamado fascículo septal ou anteromedial, sugerindo um sistema tetrafascicular.',
                  'O fascículo septal é universalmente aceito como um quarto fascículo do sistema de condução e já existem critérios eletrocardiográficos validados para o diagnóstico de seu bloqueio.'
                ],
                correctAnswer: 'O fascículo septal é universalmente aceito como um quarto fascículo do sistema de condução e já existem critérios eletrocardiográficos validados para o diagnóstico de seu bloqueio.',
                explanation: 'O sistema trifascicular clássico inclui o ramo direito, o fascículo anterossuperior e o fascículo posteroinferior do ramo esquerdo. A hipótese de um fascículo septal (anteromedial) deu origem à ideia de sistema tetrafascicular, mas esse conceito é ainda debatido e não há critérios eletrocardiográficos universalmente aceitos para diagnóstico de bloqueio desse fascículo.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q9m6',
                question: 'São formas de apresentação de bloqueio trifascicular, exceto:',
                type: 'multiple_choice',
                options: [
                  'BAV de 3º grau com ritmo de escape com QRS largo e bizarro.',
                  'Bloqueio de ramo alternante (alternância entre BRD e BRE).',
                  'BRD fixo com alternância entre BDAS e BDPI.',
                  'BRD associado ao BDAS e ao BAV de 1º grau.'
                ],
                correctAnswer: 'BRD associado ao BDAS e ao BAV de 1º grau.',
                explanation: 'O bloqueio trifascicular caracteriza-se pela presença de atraso de condução nos três fascículos do sistema intraventricular, podendo se manifestar como BAV de 3º grau com escape ventricular, bloqueio de ramo alternante ou BRD fixo com alternância entre BDAS e BDPI. A associação BRD + BDAS com BAV de 1º grau não representa um verdadeiro bloqueio trifascicular.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q10m6',
                question: 'Sobre o bloqueio de ramo mascarado, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'Caracteriza-se por R proeminente em V1, desvio de eixo para a direita e ondas S profundas em D1 e aVL.',
                  'Resulta da associação de BRD com BDPI isolado, sem relação com fibrose ou sobrecarga ventricular esquerda.',
                  'Ocorre em geral em pacientes jovens e sem cardiopatia estrutural significativa.',
                  'Apresenta onda R proeminente em V1, desvio de eixo para a esquerda e ausência de ondas S em D1 e aVL, mimetizando BRE no plano frontal.'
                ],
                correctAnswer: 'Apresenta onda R proeminente em V1, desvio de eixo para a esquerda e ausência de ondas S em D1 e aVL, mimetizando BRE no plano frontal.',
                explanation: 'O bloqueio de ramo mascarado apresenta padrão de BRD em V1 (onda R proeminente), associado a desvio do eixo para a esquerda e ausência ou discreta onda S em D1 e aVL, mimetizando BRE no plano frontal. Surge por combinação de BRD avançado com BDAS, fibrose ou SVE, sendo descrito principalmente em idosos com doença cardíaca estrutural importante.',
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
    id: 'modulo-7',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 7 – Complexo QRS – Sobrecargas',
    description: 'Sobrecargas ventriculares direita e esquerda',
    order: 7,
    lessons: [
      {
        id: 'm7l1',
        moduleId: 'modulo-7',
        title: 'Sobrecarga ventricular esquerda',
        type: 'video',
        order: 1,
        duration: '25 min',
        content: {
          description: 'Critérios para diagnóstico de sobrecarga ventricular esquerda'
        }
      },
      {
        id: 'm7l2',
        moduleId: 'modulo-7',
        title: 'Sobrecarga ventricular direita',
        type: 'video',
        order: 2,
        duration: '25 min',
        content: {
          description: 'Critérios para diagnóstico de sobrecarga ventricular direita'
        }
      },
      {
        id: 'm7l3',
        moduleId: 'modulo-7',
        title: 'Material: Sobrecargas ventriculares',
        type: 'material',
        order: 3,
        duration: '15 min',
        content: {
          description: 'Guia de critérios diagnósticos das sobrecargas',
          materials: [
            {
              id: 'm7m1',
              title: 'Sobrecargas Ventriculares - Critérios',
              description: 'PDF com todos os critérios diagnósticos',
              fileUrl: '/materials/sobrecargas-ventriculares.pdf',
              fileType: 'pdf',
              fileSize: 2048000
            }
          ]
        }
      },
      {
        id: 'm7l4',
        moduleId: 'modulo-7',
        title: 'ECGs - Sobrecargas',
        type: 'video',
        order: 4,
        duration: '30 min',
        content: {
          description: 'Exercícios práticos de identificação de sobrecargas'
        }
      },
      {
        id: 'm7-quiz',
        moduleId: 'modulo-7',
        title: 'Questionário do Módulo 7',
        type: 'quiz',
        order: 5,
        duration: '25 min',
        content: {
          description: 'Avaliação sobre sobrecargas ventriculares',
          quiz: {
            id: 'quiz-modulo-7',
            title: 'Questionário do Módulo 7 - Sobrecargas Ventriculares',
            description: 'Avaliação baseada no arquivo Excel: sobrecargas ventriculares',
            passingScore: 70,
            timeLimit: 1500,
            questions: [
              {
                id: 'q1m7',
                question: 'O critério considerado atualmente como o de melhor acurácia para diagnóstico de SVE é:',
                type: 'multiple_choice',
                options: [
                  'Sokolow-Lyon.',
                  'Cornell.',
                  'Gubner-Ungerleider.',
                  'Peguero-Lo Presti.'
                ],
                correctAnswer: 'Peguero-Lo Presti.',
                explanation: 'O critério de Peguero-Lo Presti é o mais acurado para o diagnóstico de SVE, superando em desempenho os critérios clássicos como Cornell e Sokolow-Lyon.',
                points: 3,
                difficulty: 'easy'
              },
              {
                id: 'q2m7',
                question: 'Na sobrecarga ventricular direita (SVD), qual é o padrão característico nas derivações precordiais?',
                type: 'multiple_choice',
                options: [
                  'R > S em V1, R/S > 1 em V1, S persistente até V6',
                  'S > R em V1, progressão normal da onda R',
                  'Padrão qR em V1-V3',
                  'R baixa em todas as precordiais'
                ],
                correctAnswer: 'R > S em V1, R/S > 1 em V1, S persistente até V6',
                explanation: 'Na SVD há predominância de forças direitas: R > S em V1 (R/S > 1), pode haver S persistente até V5-V6 (transição tardia), refletindo o aumento da massa ventricular direita.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q3m7',
                question: 'O que caracteriza o padrão de "strain" na sobrecarga ventricular?',
                type: 'multiple_choice',
                options: [
                  'Infradesnivelamento do ST e T invertida nas derivações com R alta',
                  'Supradesnivelamento do ST em todas as derivações',
                  'Onda T apiculada e simétrica',
                  'Segmento ST sempre normal'
                ],
                correctAnswer: 'Infradesnivelamento do ST e T invertida nas derivações com R alta',
                explanation: 'O padrão de "strain" (sobrecarga) caracteriza-se por infradesnivelamento do ST em formato convexa e onda T invertida assimétrica nas derivações que registram o ventrículo sobrecarregado.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q4m7',
                question: 'Verdadeiro ou Falso: A presença de BRE impede o diagnóstico de SVE.',
                type: 'true_false',
                correctAnswer: 'Falso',
                explanation: 'Falso. Embora o BRE dificulte o diagnóstico de SVE pelos critérios convencionais de voltagem, pode-se usar critérios específicos como aumento da duração do QRS e critérios de Cornell modificados.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q5m7',
                question: 'Qual é a sensibilidade típica dos critérios de voltagem para SVE?',
                type: 'multiple_choice',
                options: [
                  'Sensibilidade alta (>80%) e especificidade baixa',
                  'Sensibilidade baixa (<50%) e especificidade alta (>90%)',
                  'Sensibilidade e especificidade ambas altas (>90%)',
                  'Sensibilidade e especificidade ambas baixas (<50%)'
                ],
                correctAnswer: 'Sensibilidade baixa (<50%) e especificidade alta (>90%)',
                explanation: 'Os critérios de voltagem para SVE têm sensibilidade baixa (muitos falso-negativos) mas especificidade alta (poucos falso-positivos), sendo úteis quando presentes mas sua ausência não exclui SVE.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q6m7',
                question: 'Em que situações clínicas a SVD é mais comumente encontrada?',
                type: 'multiple_choice',
                options: [
                  'Hipertensão pulmonar, estenose pulmonar, TEP crônico',
                  'Hipertensão arterial sistêmica',
                  'Insuficiência mitral',
                  'Doença arterial coronariana'
                ],
                correctAnswer: 'Hipertensão pulmonar, estenose pulmonar, TEP crônico',
                explanation: 'SVD resulta de sobrecarga pressórica (estenose pulmonar, hipertensão pulmonar) ou volumétrica (CIA, insuficiência pulmonar) do ventrículo direito. TEP crônico também pode causar hipertensão pulmonar.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q7m7',
                question: 'Qual é o critério de Cornell para SVE em mulheres?',
                type: 'multiple_choice',
                options: [
                  'R em aVL > 8 mm',
                  'R em aVL > 11 mm',
                  'S em V3 + R em aVL > 20 mm',
                  'R em V5 > 26 mm'
                ],
                correctAnswer: 'R em aVL > 8 mm',
                explanation: 'O critério de Cornell para SVE em mulheres é R em aVL > 8 mm (em homens é > 11 mm). O critério de Cornell por produto é (R aVL + S V3) × duração QRS > 2440 mm.ms.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q8m7',
                question: 'Na sobrecarga biventricular, qual é o achado mais comum no ECG?',
                type: 'multiple_choice',
                options: [
                  'Critérios para SVE e SVD simultaneamente',
                  'QRS normal sem alterações',
                  'Critérios de SVE com padrão de SVD em V1',
                  'Apenas alterações inespecíficas'
                ],
                correctAnswer: 'Critérios de SVE com padrão de SVD em V1',
                explanation: 'Na sobrecarga biventricular, tipicamente há critérios de SVE (ventrículo dominante) com evidências de SVD em V1 (R/S ≥ 1), combinando características de ambas as sobrecargas.',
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
    id: 'modulo-8',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 8 – Casos Clínicos e Revisão 1 - "Revendo o que foi visto até aqui..."',
    description: 'Casos clínicos e revisão dos conceitos vistos até aqui',
    order: 8,
    lessons: [
      {
        id: 'm8l1',
        moduleId: 'modulo-8',
        title: 'Casos Clínicos e Revisão 1',
        type: 'video',
        order: 1,
        duration: '45 min',
        content: {
          description: 'Casos clínicos integrando os conhecimentos dos módulos anteriores'
        }
      },
      {
        id: 'm8l2',
        moduleId: 'modulo-8',
        title: 'ECGs – Revisão',
        type: 'video',
        order: 2,
        duration: '35 min',
        content: {
          description: 'Exercícios práticos de revisão dos conceitos fundamentais'
        }
      },
      {
        id: 'm8-quiz',
        moduleId: 'modulo-8',
        title: 'Questionário do Módulo 8',
        type: 'quiz',
        order: 3,
        duration: '40 min',
        content: {
          description: 'Avaliação de revisão dos conceitos fundamentais',
          quiz: {
            id: 'quiz-modulo-8',
            title: 'Questionário do Módulo 8 - Casos Clínicos e Revisão 1',
            description: 'Avaliação baseada no arquivo Excel: casos clínicos e revisão dos conceitos fundamentais',
            passingScore: 70,
            timeLimit: 2400,
            questions: [
              {
                id: 'q1m8',
                question: 'Sobre a onda P e o intervalo PR, marque a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'A onda P resulta da despolarização atrial, sendo sua porção inicial correspondente ao átrio direito e a porção final ao átrio esquerdo',
                  'O intervalo PR corresponde à soma da onda P e do segmento PR, representando o tempo do impulso desde os átrios até o início da despolarização ventricular',
                  'O segmento PR é uma deflexão positiva após a onda P, causada pela despolarização ventricular precoce',
                  'O atraso no nó AV é representado pelo segmento PR, que aparece como uma linha isoelétrica no ECG'
                ],
                correctAnswer: 'O segmento PR é uma deflexão positiva após a onda P, causada pela despolarização ventricular precoce',
                explanation: 'O segmento PR não é uma deflexão positiva, mas sim uma linha isoelétrica resultante do atraso fisiológico do impulso no nó AV antes da despolarização ventricular.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q2m8',
                question: 'Sobre as ondas do ECG, marque a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O complexo QRS representa a despolarização ventricular e pode apresentar diferentes morfologias (mono, bi ou trifásico)',
                  'O ponto J marca a transição entre o final do complexo QRS e o início do segmento ST',
                  'A onda T geralmente é simétrica, com início e final lentos, e independe da polaridade do QRS',
                  'A onda U pode ser observada em V2 e V3, especialmente em situações de bradicardia, e sua origem é incerta'
                ],
                correctAnswer: 'A onda T geralmente é simétrica, com início e final lentos, e independe da polaridade do QRS',
                explanation: 'A onda T não é simétrica: ela é tipicamente assimétrica, com início mais lento e final mais rápido, e geralmente acompanha a polaridade do QRS.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q3m8',
                question: 'Sobre a análise passo a passo do ECG, marque a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'Antes de analisar o traçado, é essencial confirmar os dados de identificação do paciente, verificar a velocidade e calibração do eletrocardiógrafo e descartar artefatos ou troca de eletrodos',
                  'O ritmo é considerado sinusal quando a onda P é positiva em D1, D2 e aVF, podendo ser plus-minus em V1',
                  'O intervalo PR normal varia entre 120 e 200 ms; valores menores podem sugerir via acessória, e valores maiores podem indicar BAV de 1º grau',
                  'O QRS com duração de até 130 ms é sempre considerado normal, independentemente da morfologia ou presença de bloqueios'
                ],
                correctAnswer: 'O QRS com duração de até 130 ms é sempre considerado normal, independentemente da morfologia ou presença de bloqueios',
                explanation: 'O QRS deve ter duração inferior a 100 ms para ser considerado normal. Valores entre 100 e 120 ms são limítrofes, e acima de 120 ms indicam distúrbios de condução ventricular.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q4m8',
                question: 'Sobre as derivações eletrocardiográficas, marque a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'As derivações dos membros (D1, D2 e D3) são chamadas bipolares, registram a diferença de potencial entre dois membros.',
                  'As derivações aumentadas (aVR, aVL e aVF) utilizam o terminal central de Wilson como referência e representam, respectivamente, braço direito, braço esquerdo e perna esquerda',
                  'As derivações precordiais (V1 a V6) são posicionadas no plano horizontal do tórax',
                  'A perna direita participa da formação das derivações bipolares e aumentadas, servindo como polo positivo em D2 e aVF'
                ],
                correctAnswer: 'A perna direita participa da formação das derivações bipolares e aumentadas, servindo como polo positivo em D2 e aVF',
                explanation: 'A perna direita não participa da formação das derivações: ela funciona apenas como eletrodo terra, garantindo estabilidade elétrica do traçado.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q5m8',
                question: 'Sobre as características do ritmo sinusal no ECG, assinale a alternativa correta:',
                type: 'multiple_choice',
                options: [
                  'O ritmo é considerado sinusal quando a onda P é negativa em D1, D2 e aVF',
                  'O ritmo é considerado sinusal quando há uma onda P precedendo cada QRS e a onda P é positiva em D1, D2 e aVF',
                  'O ritmo é considerado sinusal quando a onda P é totalmente positiva em V1',
                  'O ritmo é considerado sinusal quando há ausência de ondas P visíveis e ritmo irregularmente irregular'
                ],
                correctAnswer: 'O ritmo é considerado sinusal quando há uma onda P precedendo cada QRS e a onda P é positiva em D1, D2 e aVF',
                explanation: 'O ritmo sinusal se caracteriza pela presença de ondas P precedendo cada QRS (relação 1:1) e eixo da onda P entre -30° e +90°, sendo positiva em D1, D2 e aVF. Ondas P totalmente positivas em V1 não são esperadas (sugerem ritmo atrial ectópico) e ausência de ondas P pode indicar fibrilação atrial ou ritmos juncionais.',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q6m8',
                question: 'Na análise do ritmo cardíaco pelo ECG, qual das alternativas descreve corretamente a abordagem sistemática?',
                type: 'multiple_choice',
                options: [
                  'Avaliar apenas se o QRS é estreito ou largo, ignorando a presença de ondas P',
                  'Considerar o ritmo regular sempre que houver pelo menos duas ondas P consecutivas, independentemente da relação com o QRS',
                  'Verificar a presença e morfologia da onda P, a relação P:QRS, a duração do QRS e a regularidade dos intervalos RR',
                  'Definir o ritmo exclusivamente pela morfologia da onda T e pelo intervalo QT'
                ],
                correctAnswer: 'Verificar a presença e morfologia da onda P, a relação P:QRS, a duração do QRS e a regularidade dos intervalos RR',
                explanation: 'A análise do ritmo no ECG deve ser sistemática: observar a presença e morfologia da onda P, avaliar a relação P:QRS (1:1 ou não), a largura do QRS (estreito ou alargado) e a regularidade dos intervalos RR (regulares ou irregulares). Isso permite diferenciar ritmos sinusais, juncionais, ventriculares e arritmias como FA.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q7m8',
                question: 'Sobre a análise do ritmo no ECG, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O ritmo sinusal é caracterizado por ondas P positivas em D1, D2 e aVF, cada uma precedendo um QRS, com eixo da onda P entre –30° e +90°',
                  'A ausência de ondas P bem definidas, associada a intervalos RR irregularmente irregulares, sugere fibrilação atrial',
                  'O flutter atrial apresenta ondas em "dente de serra" (ondas F) mais evidentes em derivações inferiores, geralmente com condução AV fixa',
                  'A análise do ritmo no ECG pode ser feita apenas pela observação do intervalo RR, sem necessidade de avaliar ondas P ou intervalos RR'
                ],
                correctAnswer: 'A análise do ritmo no ECG pode ser feita apenas pela observação do intervalo RR, sem necessidade de avaliar ondas P ou intervalos RR',
                explanation: 'A análise do ritmo é sempre multifatorial: deve-se avaliar ondas P, relação P:QRS, largura do QRS e regularidade dos intervalos RR. O intervalo RR isoladamente não define o ritmo.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q8m8',
                question: 'Na avaliação da regularidade e origem do ritmo pelo ECG, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'Ritmos com QRS estreito e onda P visível em relação 1:1 com o QRS sugerem origem supraventricular',
                  'Ritmos de escape juncional apresentam frequência entre 40–60 bpm, QRS geralmente estreito e ondas P que podem aparecer antes, durante ou após o QRS',
                  'Ritmos ventriculares tendem a apresentar QRS largo (> 120 ms) e frequência de escape geralmente inferior a 40 bpm',
                  'Todo QRS estreito e regular deve ser considerado, até prova em contrário, como taquicardia ventricular'
                ],
                correctAnswer: 'Todo QRS estreito e regular deve ser considerado, até prova em contrário, como taquicardia ventricular',
                explanation: 'QRS estreito e regular está mais relacionado a taquicardias supraventriculares. O critério de "considerar TV até prova em contrário" aplica-se a taquicardias de QRS largo, não estreito.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q9m8',
                question: 'Sobre a análise do ritmo no ECG, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'No ritmo sinusal, a onda P é positiva em D1, D2 e aVF',
                  'A despolarização atrial se inicia no átrio direito, com posterior ativação do átrio esquerdo',
                  'O ritmo atrial ectópico apresenta ondas P de morfologia diferente da sinusal',
                  'O ritmo de escape ventricular apresenta QRS estreito (< 120 ms) e frequência entre 40–60 bpm'
                ],
                correctAnswer: 'O ritmo de escape ventricular apresenta QRS estreito (< 120 ms) e frequência entre 40–60 bpm',
                explanation: 'O ritmo de escape ventricular é caracterizado por QRS largo (> 120 ms) e frequência < 40 bpm. QRS estreito com frequência entre 40–60 bpm corresponde ao ritmo de escape juncional.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q10m8',
                question: 'Sobre o sistema de condução do coração, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'O nó sinusal está localizado no septo interventricular, sendo a única conexão elétrica normal entre átrios e ventrículos',
                  'O feixe de Bachmann é uma estrutura especializada de condução, histologicamente distinta do miocárdio atrial',
                  'O nó atrioventricular é responsável por retardar a condução elétrica, permitindo o enchimento ventricular antes da sístole ventricular',
                  'O ramo esquerdo do feixe de His é indivisível, não apresentando subdivisões em fascículos'
                ],
                correctAnswer: 'O nó atrioventricular é responsável por retardar a condução elétrica, permitindo o enchimento ventricular antes da sístole ventricular',
                explanation: 'O nó AV é a única conexão elétrica normal entre átrios e ventrículos e sua função principal é modular o impulso, garantindo o enchimento ventricular antes da contração. O nó sinusal está na parede do átrio direito, não no septo. O feixe de Bachmann não é especializado, mas sim tecido muscular comum. O ramo esquerdo se divide em fascículos anterossuperior, posteroinferior e, em parte dos casos, um fascículo septal',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q11m8',
                question: 'Em relação às estruturas do sistema de condução cardíaco, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O nó sinusal, localizado na parede posterolateral do átrio direito, próximo à veia cava superior, é o marcapasso dominante do coração',
                  'O nó AV está situado no ápice do triângulo de Koch e é irrigado pela artéria do nó AV, geralmente ramo da coronária direita',
                  'O ramo direito do feixe de His percorre o septo interventricular até o ápice do ventrículo direito',
                  'O fascículo anterossuperior do ramo esquerdo conduz o estímulo até a parede posteroinferior do ventrículo esquerdo'
                ],
                correctAnswer: 'O fascículo anterossuperior do ramo esquerdo conduz o estímulo até a parede posteroinferior do ventrículo esquerdo',
                explanation: 'O fascículo anterossuperior do ramo esquerdo se direciona para a região anterobasal do ventrículo esquerdo, em direção ao músculo papilar anterior e à parede anterolateral. Já o fascículo posteroinferior é que se estende em direção à parede posteroinferior do VE.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q12m8',
                question: 'Qual deste é critério diagnóstico de SAE:',
                type: 'multiple_choice',
                options: [
                  'Índice de Morris positivo: porção terminal negativa da onda P em V1 com duração > 40 ms e amplitude > 1 mm',
                  'Onda P ≥ 2,5 mm em D2',
                  'Onda P ≥ 120 ms em D2',
                  'Onda P totalmente positiva em V1'
                ],
                correctAnswer: 'Índice de Morris positivo: porção terminal negativa da onda P em V1 com duração > 40 ms e amplitude > 1 mm',
                explanation: 'O diagnóstico eletrocardiográfico de sobrecarga atrial esquerda (SAE) baseia-se principalmente no índice de Morris positivo, definido pela porção terminal negativa da onda P em V1 com duração superior a 40 ms e amplitude maior que 1 mm.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q13m8',
                question: 'Em relação às anormalidades atriais, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'No bloqueio interatrial avançado, observamos ondas P com morfologia plus-minus em D2, D3 e aVF',
                  'Os sinais de Sodi-Pallares e de Peñaloza-Tranchesi são achados indiretos de sobrecarga atrial direita',
                  'O índice de Morris está presente quando a porção negativa da onda P em V1 apresenta > 40 ms de duração e > 1 mm de amplitude',
                  'A onda P com duração > 120 ms em D2 é altamente específica para o diagnóstico de sobrecarga atrial esquerda'
                ],
                correctAnswer: 'A onda P com duração > 120 ms em D2 é altamente específica para o diagnóstico de sobrecarga atrial esquerda',
                explanation: 'A onda P > 120 ms em D2 pode estar presente na sobrecarga atrial esquerda (SAE), mas não é um critério altamente específico para esse diagnóstico. Esse achado esta mais associado ao bloqueio interatrial (BIA).',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q14m8',
                question: 'Em relação às sobrecargas ventriculares, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O critério de Peguero-Lo Presti é o que possui melhor acurácia para o diagnóstico de SVE',
                  'Os critérios eletrocardiográficos de sobrecargas ventriculares possuem alta sensibilidade, porém baixa especificidade',
                  'A SVE pode provocar alterações secundárias na repolarização, como o padrão strain',
                  'O fenômeno de Katz-Wachtel é descrito na sobrecarga biventricular em crianças com cardiopatia congênita'
                ],
                correctAnswer: 'Os critérios eletrocardiográficos de sobrecargas ventriculares possuem alta sensibilidade, porém baixa especificidade',
                explanation: 'Na realidade, os critérios eletrocardiográficos para sobrecarga ventricular apresentam alta especificidade e baixa sensibilidade.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q15m8',
                question: 'Em relação aos bloqueios divisionais, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'O BDAS cursa com desvio do eixo para a direita e R de D3 > R de D2',
                  'O BDPI é um achado frequente, com prevalência estimada em 5 a 10% na população geral',
                  'O BDAS é caracterizado por desvio do eixo para a esquerda, S de D3 > S de D2 e tempo de ativação ventricular em aVL > 45 ms',
                  'O BDPI se caracteriza por desvio do eixo para a esquerda, R de D2 > R de D3 e deflexão intrínsecoide em aVR > 45 ms'
                ],
                correctAnswer: 'O BDAS é caracterizado por desvio do eixo para a esquerda, S de D3 > S de D2 e tempo de ativação ventricular em aVL > 45 ms',
                explanation: 'O BDAS apresenta desvio do eixo para a esquerda além de-45°, S de D3 maior que S de D2 e tempo de ativação ventricular em aVL > 45 ms. O BDPI, ao contrário, é raro (prevalência < 0,1%) e caracteriza-se por desvio do eixo para a direita, R de D3 > R de D2 e tempo de ativação ventricular em aVF > 45 ms.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q16m8',
                question: 'Qual dos critérios abaixo não é utilizado para o diagnóstico de SVE?',
                type: 'multiple_choice',
                options: [
                  'S em V1 + R em V5 ou V6 > 35 mm',
                  'R em V1 > 7 mm ou relação R/S > 1 em V1',
                  'R em aVL + S em V3 > 28 mm em homens ou > 20 mm em mulheres',
                  'R em D1 + S em D3 > 25 mm'
                ],
                correctAnswer: 'R em V1 > 7 mm ou relação R/S > 1 em V1',
                explanation: 'O aumento de R em V1 (> 7 mm) ou relação R/S > 1 é um critério de sobrecarga ventricular direita (SVD), enquanto os critérios de Sokolow-Lyon, Cornell e Gubner-Ungerleider são clássicos para o diagnóstico de SVE.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q17m8',
                question: 'Em relação aos bloqueios de ramo no eletrocardiograma, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'O BRD sempre causa desvio do eixo elétrico para a direita.',
                  'O BRE cursa com QRS ≥ 120 ms, perda da onda q em derivações laterais esquerdas e ondas R alargadas ou entalhadas em D1, aVL, V5 e V6.',
                  'O bloqueio intraventricular inespecífico ocorre em corações estruturalmente normais e não tem impacto prognóstico.',
                  'O BRE não interfere no diagnóstico de infarto agudo, já que não altera o segmento ST.'
                ],
                correctAnswer: 'O BRE cursa com QRS ≥ 120 ms, perda da onda q em derivações laterais esquerdas e ondas R alargadas ou entalhadas em D1, aVL, V5 e V6.',
                explanation: 'O BRE é caracterizado por QRS ≥ 120 ms, ausência de ondas q em D1, V5 e V6 e ondas R entalhadas nas derivações lalterais, acompanhado de alterações secundárias da repolarização. O BRE de fato dificulta a análise do segmento ST e o diagnóstico de infarto agudo do miocárdio.',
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
    id: 'modulo-9',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 9 – Síndrome Coronária Aguda',
    description: 'Diagnóstico eletrocardiográfico das síndromes coronarianas agudas',
    order: 9,
    lessons: [
      {
        id: 'm9l1',
        moduleId: 'modulo-9',
        title: 'Paradigma OCA/NOCA',
        type: 'video',
        order: 1,
        duration: '30 min',
        content: {
          description: 'Novo paradigma de oclusão vs não-oclusão coronária aguda'
        }
      },
      {
        id: 'm9l2',
        moduleId: 'modulo-9',
        title: 'Anatomia coronária',
        type: 'video',
        order: 2,
        duration: '25 min',
        content: {
          description: 'Anatomia das artérias coronárias e territórios de irrigação'
        }
      },
      {
        id: 'm9l3',
        moduleId: 'modulo-9',
        title: 'Topografia do Infarto',
        type: 'video',
        order: 3,
        duration: '30 min',
        content: {
          description: 'Localização topográfica do infarto no ECG'
        }
      },
      {
        id: 'm9l4',
        moduleId: 'modulo-9',
        title: 'Material: Topografia do infarto',
        type: 'material',
        order: 4,
        duration: '15 min',
        content: {
          description: 'Material de apoio sobre localização do infarto',
          materials: [
            {
              id: 'm9m1',
              title: 'Topografia do Infarto - Atlas',
              description: 'Atlas das localizações do infarto no ECG',
              fileUrl: '/materials/topografia-infarto.pdf',
              fileType: 'pdf',
              fileSize: 3072000
            }
          ]
        }
      },
      {
        id: 'm9l5',
        moduleId: 'modulo-9',
        title: 'Fases eletrocardiográficas do infarto',
        type: 'video',
        order: 5,
        duration: '25 min',
        content: {
          description: 'Evolução temporal das alterações eletrocardiográficas'
        }
      },
      {
        id: 'm9l6',
        moduleId: 'modulo-9',
        title: 'Supradesnivelamento do segmento ST',
        type: 'video',
        order: 6,
        duration: '35 min',
        content: {
          description: 'Características do supradesnivelamento isquêmico'
        }
      },
      {
        id: 'm9l7',
        moduleId: 'modulo-9',
        title: 'ECGs - Supradesnivelamento do segmento ST',
        type: 'video',
        order: 7,
        duration: '30 min',
        content: {
          description: 'Exercícios práticos com supradesnivelamento de ST'
        }
      },
      {
        id: 'm9l8',
        moduleId: 'modulo-9',
        title: 'Sinais eletrocardiográficos de OCA – parte 1',
        type: 'video',
        order: 8,
        duration: '30 min',
        content: {
          description: 'Primeiros sinais eletrocardiográficos de oclusão coronária'
        }
      },
      {
        id: 'm9l9',
        moduleId: 'modulo-9',
        title: 'Sinais eletrocardiográficos de OCA – parte 2',
        type: 'video',
        order: 9,
        duration: '30 min',
        content: {
          description: 'Sinais eletrocardiográficos avançados de oclusão coronária'
        }
      },
      {
        id: 'm9l10',
        moduleId: 'modulo-9',
        title: 'Material: Sinais de OCA, SOCA e Fibrose Miocárdica',
        type: 'material',
        order: 10,
        duration: '20 min',
        content: {
          description: 'Guia completo dos sinais eletrocardiográficos',
          materials: [
            {
              id: 'm9m2',
              title: 'Sinais de OCA, SOCA e Fibrose',
              description: 'Manual completo dos sinais eletrocardiográficos',
              fileUrl: '/materials/sinais-oca-soca-fibrose.pdf',
              fileType: 'pdf',
              fileSize: 4096000
            }
          ]
        }
      },
      {
        id: 'm9l11',
        moduleId: 'modulo-9',
        title: 'ECGs - Sinais de OCA',
        type: 'video',
        order: 11,
        duration: '35 min',
        content: {
          description: 'Exercícios práticos identificando sinais de OCA'
        }
      },
      {
        id: 'm9l12',
        moduleId: 'modulo-9',
        title: 'Sinais eletrocardiográficos de SOCA',
        type: 'video',
        order: 12,
        duration: '25 min',
        content: {
          description: 'Sinais de síndrome coronariana aguda sem oclusão'
        }
      },
      {
        id: 'm9l13',
        moduleId: 'modulo-9',
        title: 'ECGs - Sinais de SOCA',
        type: 'video',
        order: 13,
        duration: '30 min',
        content: {
          description: 'Exercícios práticos com sinais de SOCA'
        }
      },
      {
        id: 'm9l14',
        moduleId: 'modulo-9',
        title: 'Sinais Eletrocardiográficos de fibrose miocárdica',
        type: 'video',
        order: 14,
        duration: '25 min',
        content: {
          description: 'Identificação de fibrose miocárdica no ECG'
        }
      },
      {
        id: 'm9l15',
        moduleId: 'modulo-9',
        title: 'ECGs - Sinais de fibrose miocárdica',
        type: 'video',
        order: 15,
        duration: '30 min',
        content: {
          description: 'Exercícios práticos com sinais de fibrose'
        }
      },
      {
        id: 'm9-quiz',
        moduleId: 'modulo-9',
        title: 'Questionário do Módulo 9',
        type: 'quiz',
        order: 16,
        duration: '45 min',
        content: {
          description: 'Avaliação sobre síndrome coronariana aguda',
          quiz: {
            id: 'quiz-modulo-9',
            title: 'Questionário do Módulo 9 - Síndrome Coronária Aguda',
            description: 'Avaliação baseada no arquivo Excel: síndrome coronária aguda, diagnóstico e localização topográfica',
            passingScore: 75,
            timeLimit: 3000,
            questions: [
              {
                id: 'q1m9',
                question: 'Em relação ao novo paradigma OCA–NOCA, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'OCA só deve ser diagnosticada quando há supradesnivelamento típico do segmento ST.',
                  'NOCA corresponde a pacientes com artéria totalmente ocluída, mas com circulação colateral preservada.',
                  'OCA refere-se a pacientes com oclusão total ou quase total de uma artéria coronária, exigindo reperfusão imediata.',
                  'O paradigma OCA–NOCA se baseia apenas em critérios eletrocardiográficos, sem levar em conta a fisiopatologia coronária.'
                ],
                correctAnswer: 'OCA refere-se a pacientes com oclusão total ou quase total de uma artéria coronária, exigindo reperfusão imediata.',
                explanation: 'OCA define-se pela presença de oclusão total ou quase total de uma artéria coronária com colaterais insuficientes, situação que demanda reperfusão imediata. Já NOCA se refere à ausência de oclusão significativa.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q2m9',
                question: 'Em relação aos critérios eletrocardiográficos de OCA (Oclusão Coronária Aguda), assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'Apenas o supradesnivelamento convexo do segmento ST pode indicar OCA.',
                  'OCA pode se manifestar por sinais sutis, como infradesnivelamento isolado em aVL ou padrão de Aslanger.',
                  'OCA só deve ser considerada quando houver onda Q patológica instalada.',
                  'O diagnóstico de OCA independe do ECG e baseia-se exclusivamente em marcadores laboratoriais.'
                ],
                correctAnswer: 'OCA pode se manifestar por sinais sutis, como infradesnivelamento isolado em aVL ou padrão de Aslanger.',
                explanation: 'O diagnóstico de OCA vai além do supradesnivelamento típico. Existem mais de 10 sinais eletrocardiográficos de OCA descritos na literatura médica.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q3m9',
                question: 'Em relação à acurácia do supradesnivelamento do segmento ST no diagnóstico de OCA, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O supradesnivelamento do ST possui alta especificidade  para o diagnóstico de OCA, mas sensibilidade limitada.',
                  'A ausência de supradesnivelamento do ST exclui a possibilidade de OCA.',
                  'A abordagem OCA-NOCA aumenta a sensibilidade do diagnóstico de oclusões coronárias em relação ao paradigma "com supra/sem supra".',
                  'O supradesnivelamento de ST não deve ser o único sinal pesquisado para diagnosticar OCA.'
                ],
                correctAnswer: 'A ausência de supradesnivelamento do ST exclui a possibilidade de OCA.',
                explanation: 'A ausência de supradesnivelamento do ST não exclui OCA. Já foi demosntrado que a oclusão coronária pode ocorrer mesmo sem supradesnivelamento clássico, reforçando a necessidade da abordagem OCA-NOCA.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q4m9',
                question: 'Sobre a evolução eletrocardiográfica clássica da OCA, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'As ondas Q patológicas surgem geralmente apenas após 72 horas do início do infarto.',
                  'As ondas T hiperagudas são alterações  aparecem geralmente após o supradesnivelamento de ST.',
                  'A resolução do supradesnivelamento do ST pode indicar reperfusão bem-sucedida.',
                  'A inversão das ondas T é sempre transitória e nunca persiste por mais de 48 horas.'
                ],
                correctAnswer: 'A resolução do supradesnivelamento do ST pode indicar reperfusão bem-sucedida.',
                explanation: 'A resolução do supradesnivelamento do ST é um marco da recuperação miocárdica e pode indicar reperfusão bem-sucedida. Ondas T hiperagudas são precoces, ondas Q podem surgir já nas primeiras horas e as inversões de T podem durar dias ou semanas.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q5m9',
                question: 'Em relação à anatomia coronária, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'A artéria coronária direita origina-se do seio coronário esquerdo.',
                  'A artéria descendente anterior irriga os dois terços posteriores do septo interventricular.',
                  'A artéria circunflexa dá origem a ramos marginais obtusos que suprem a parede lateral do ventrículo esquerdo.',
                  'O ramo do nó sinusal origina-se exclusivamente da artéria coronária direita.'
                ],
                correctAnswer: 'A artéria circunflexa dá origem a ramos marginais obtusos que suprem a parede lateral do ventrículo esquerdo.',
                explanation: 'A artéria circunflexa origina ramos marginais obtusos que suprem a parede lateral do ventrículo esquerdo. Já a DA irriga os dois terços anteriores do septo, a CD surge do seio direito, e o ramo do nó sinusal pode vir da CD (60%) ou da CX (40%).',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q6m9',
                question: 'Sobre a irrigação do sistema de condução, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O nó sinusal é irrigado pela artéria coronária direita em cerca de 60% dos casos.',
                  'O nó AV é suprido pela artéria coronária direita em 90% dos casos.',
                  'O ramo direito e a divisão anterossuperior do ramo esquerdo recebem suprimento dos ramos septais da artéria descendente anterior.',
                  'O tronco do ramo esquerdo do feixe de His recebe suprimento exclusivamente da artéria circunflexa.'
                ],
                correctAnswer: 'O tronco do ramo esquerdo do feixe de His recebe suprimento exclusivamente da artéria circunflexa.',
                explanation: 'O tronco do ramo esquerdo do feixe de His recebe dupla irrigação, proveniente da descendente anterior e da coronária direita.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q7m9',
                question: 'O sinal clássico de isquemia transmural é:',
                type: 'multiple_choice',
                options: [
                  'O infradesnivelamento do sgemento ST.',
                  'O supradesnivalemento do segmento ST.',
                  'A onda Q patológica.',
                  'A onda T negativa.'
                ],
                correctAnswer: 'O supradesnivalemento do segmento ST.',
                explanation: 'O sinal clássico de insquemia transmural é o supradesnivelamento do segmento ST.',
                points: 3,
                difficulty: 'easy'
              },
              {
                id: 'q8m9',
                question: 'Em relação à correlação entre o padrão eletrocardiográfico e a topografia do infarto, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'Ondas Q em D2, D3 e aVF correspondem a fibrose da parede lateral, geralmente associado àoclusão da artéria circunflexa.',
                  'O padrão de Q em V1-V2 até V3-V6, D1 e aVL indica fibrose anterior extensa, provocada pela oclusão do terço proximal da artéria descendente anterior.',
                  'O padrão de QS ou QR em aVL e D1, corresponde a fibrose da parede inferolateral.',
                  'Ondas Q em V1-V2 isoladas representam fibrose da parede anterior média.'
                ],
                correctAnswer: 'O padrão de Q em V1-V2 até V3-V6, D1 e aVL indica fibrose anterior extensa, provocada pela oclusão do terço proximal da artéria descendente anterior.',
                explanation: 'O padrão de ondas Q em V1-V2 até V3-V6, D1 e aVL caracteriza fibrose da parede anterior extensa, geralmente por oclusão proximal da DA. Já Q em V1-V2 isoladas correspondem a fibrose septal, e Q em aVL, D1 e V2 indica fibrose da parede anterior média.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q9m9',
                question: 'Sobre a classificação atual da localização do infarto do miocárdio, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'A onda R alta em V1-V2, antes atribuída a infarto de parede posterior, é hoje reconhecida como marcador de fibrose da parede lateral.',
                  'Ondas Q em D1, aVL e V2, indicam infarto da parede anterior média, irrigada pelo primeiro ramo diagonal da DA.',
                  'O termo "parede posterior" não é mais recomendado.',
                  'A presença de QS em V1 a V6 continua sendo interpretada como infarto anterosseptal.'
                ],
                correctAnswer: 'A presença de QS em V1 a V6 continua sendo interpretada como infarto anterosseptal.',
                explanation: 'A terminologia atual substituiu o termo "anterosseptal" por "anteroapical" quando há QS em V1-V2 até V3-V6. O termo "parede posterior" também foi abandonado.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q10m9',
                question: 'Em relação ao supradesnivelamento do segmento ST assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'A morfologia convexa ou retificada do segmento ST apresenta alta especificidade para o diagnóstico de infarto agudo do miocárdio.',
                  'A morfologia côncava do ST, conhecida como "supra feliz", é sempre um marcador de condições benignas e exclui OCA.',
                  'A presença de infradesnivelamento recíproco do ST em derivações opostas aumenta a especificidade para o diagnóstico de OCA.',
                  'Durante a evolução de um infarto, a morfologia do ST pode mudar de côncava para retificada ou convexa, refletindo a progressão da isquemia.'
                ],
                correctAnswer: 'A morfologia côncava do ST, conhecida como "supra feliz", é sempre um marcador de condições benignas e exclui OCA.',
                explanation: 'O mito de que o supradesnivelamento côncavo ("supra feliz") indica apenas causas benignas não é sustentado pelas evidências. Estudos mostram que essa morfologia pode estar presente em até 40% dos pacientes com OCA, incluindo infartos extensos.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q11m9',
                question: 'De acordo com as diretrizes atuais e os avanços recentes no diagnóstico eletrocardiográfico do infarto agudo do miocárdio, assinale a alternativa INCORRETA:',
                type: 'multiple_choice',
                options: [
                  'O supradesnivelamento isquêmico do segmento ST é definido quando há elevação do ponto J em pelo menos duas derivações contíguas, respeitando os pontos de corte de acordo com sexo, idade e derivação.',
                  'O supradesnivelamento sutil, entre 0,1 e 1 mm, não preenche os critérios clássicos de IAMCSST, mas pode estar associado a OCA, principalmente em infartos inferiores e laterais.',
                  'O padrão de Aslanger pode indicar infarto inferior por oclusão da CX e caracteriza-se por supra apenas em D3, não obedecendo a regra de supra em 2 derivações contíguas conforme as diretrizes atuais.',
                  'A ausência de supradesnivelamento do segmento ST em duas derivações contíguas exclui de forma confiável o diagnóstico de OCA.'
                ],
                correctAnswer: 'A ausência de supradesnivelamento do segmento ST em duas derivações contíguas exclui de forma confiável o diagnóstico de OCA.',
                explanation: 'A ausência de supradesnivelamento clássico não exclui OCA, já que muitos casos podem se manifestar com supradesnivelamento sutil ou padrões atípicos, como o padrão de Aslanger. Esses achados reforçam a importância da abordagem OCA-NOCA.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q12m9',
                question: 'Em relação a topografia do infarto no ECG, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'O infarto da parede anterior extensa é caracterizado por ondas Q em D1, aVL, V5–V6.',
                  'O infarto da parede lateral manifesta-se por ondas Q em D2, D3 e aVF.',
                  'O infarto da parede inferior é evidenciado por ondas Q em D2, D3 e aVF.',
                  'O infarto da parede anterior média é definido por ondas Q em V1–V3.'
                ],
                correctAnswer: 'O infarto da parede inferior é evidenciado por ondas Q em D2, D3 e aVF.',
                explanation: 'O infarto da parede inferior cursa com alterações em D2, D3 e aVF, geralmente relacionado à oclusão da coronária direita (mais comum) ou da circunflexa. O infarto anterior extenso envolve V1–V6, D1 e aVL, por oclusão proximal da DA; o lateral é visto em D1, aVL, V5–V6, por oclusão da CX; e o anterior médio é mais bem caracterizado por ondas Q em D1, aVL e V2, associado ao primeiro ramo diagonal da DA.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q13m9',
                question: 'Sobre o "sinal da bandeira da África do Sul" assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'Indica oclusão da artéria circunflexa.',
                  'Representa a associação de supradesnivelamento de ST em D1, aVL e V2 com infradesnivelamento na parede inferior, mais evidente em D3.',
                  'É observado quando há supradesnivelamento de ST em D2, D3, aVF, V5-V6.',
                  'Indica envolvimento isolado da parede lateral.'
                ],
                correctAnswer: 'Representa a associação de supradesnivelamento de ST em D1, aVL e V2 com infradesnivelamento na parede inferior, mais evidente em D3.',
                explanation: 'O sinal da bandeira da África do Sul corresponde à presença de supradesnivelamento em D1, aVL e V2 (território da parede anterior média) associado a infradesnivelamento inferior, predominante em D3. O padrão, além de ser útil no ensino, tem valor diagnóstico para o infarto da parede anterior média, geralmente associado à oclusão do primeiro ramo diagonal da DA.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q14m9',
                question: 'Um homem de 58 anos, hipertenso, chega ao pronto-socorro com dor torácica intensa há 2 horas. O ECG mostra supradesnivelamento do segmento ST em D2, D3 e aVF, associado a infradesnivelamento recíproco em D1 e aVL. Qual é o diagnóstico mais provável?',
                type: 'multiple_choice',
                options: [
                  'Infarto da parede anterior por oclusão da DA proximal.',
                  'Infarto da parede inferior por provável oclusão da artéria coronária direita.',
                  'Infarto lateral por oclusão da artéria circunflexa.',
                  'Infarto da parede inferior por provável oclusão da artéria circunflexa.'
                ],
                correctAnswer: 'Infarto da parede inferior por provável oclusão da artéria coronária direita.',
                explanation: 'O supradesnivelamento em D2, D3 e aVF é característico de infarto inferior, frequentemente relacionado à oclusão da artéria coronária direita, especialmente quando há infradesnivelamento recíproco em D1 e aVL.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q15m9',
                question: 'Paciente de 62 anos apresenta dor torácica e o ECG mostra infradesnivelamento de ST em V1 a V3. Qual é a melhor conduta?',
                type: 'multiple_choice',
                options: [
                  'Solicitar derivações V7 a V9.',
                  'Solicitar V3R e V4R.',
                  'Repetir o ECG em 6 horas.',
                  'Diagnosticar IAMSSST.'
                ],
                correctAnswer: 'Solicitar derivações V7 a V9.',
                explanation: 'O infradesnivelamento de V1 a V3 pode representar a "imagem em espelho" de um supradesnivelamento lateral. Por isso, é obrigatório registrar as derivações V7–V9 para confirmar ou excluir infarto da parede lateral por oclusão da CX.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q16m9',
                question: 'Em pacientes com infarto inferior, qual achado deve levantar suspeita de acometimento do ventrículo direito?',
                type: 'multiple_choice',
                options: [
                  'Supradesnivelamento ≥ 0,5 mm em V3R e V4R.',
                  'Inversão de onda T em V5-V6.',
                  'Supradesnivelamento em V3 > V1.',
                  'Infradesnivelamento em V1-V3.'
                ],
                correctAnswer: 'Supradesnivelamento ≥ 0,5 mm em V3R e V4R.',
                explanation: 'O infarto de VD deveria ser investigado em todo paciente com infarto inferior. A confirmação é feita com supradesnivelamento ≥ 0,5 mm em V3R e V4R.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q17m9',
                question: 'O chamado "sinal de de Winter" está associado a qual condição?',
                type: 'multiple_choice',
                options: [
                  'Infarto anterior extenso por oclusão proximal da artéria descendente anterior.',
                  'Infarto inferior por oclusão da coronária direita.',
                  'Infarto lateral por oclusão da artéria circunflexa.',
                  'Pericardite aguda.'
                ],
                correctAnswer: 'Infarto anterior extenso por oclusão proximal da artéria descendente anterior.',
                explanation: 'O sinal de de Winter é caracterizado por ondas T apiculadas e simétricas em V1-V6, associadas a infradesnivelamento do ST, e indica oclusão proximal da DA.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q18m9',
                question: 'Qual é a utilidade da fórmula de 4 variáveis?',
                type: 'multiple_choice',
                options: [
                  'Diagnosticar infarto da parede inferior.',
                  'Diferenciar infarto da parede anterior do supradesnivelamento normal de V2 e V3.',
                  'Diferenciar infarto de pericardite aguda.',
                  'Diagnosticar síndrome de Takotsubo'
                ],
                correctAnswer: 'Diferenciar infarto da parede anterior do supradesnivelamento normal de V2 e V3.',
                explanation: 'A fórmula de 4 variáveis é especialmente útil para diferenciar OCA de causas não isquêmicas de supradesnivelamento na parede anterior.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q19m9',
                question: 'Um paciente de 68 anos chega à emergência com dor torácica intensa há 2 horas. O ECG mostra BRE. Qual das alternativas abaixo é a mais adequada em relação ao diagnóstico de infarto nesse contexto?',
                type: 'multiple_choice',
                options: [
                  'O diagnóstico de infarto com supra pode ser descartado, já que o BRE explica o quadro clínico.',
                  'O BRE não interfere na análise do segmento ST, portanto os critérios habituais de supra de ST podem ser aplicados normalmente.',
                  'O diagnóstico de OCA deve ser considerado utilizando critérios específicos, como os critérios de Sgarbossa modificados ou algoritmo de Barcelona.',
                  'A presença de BRE novo ou presumivelmente novo é, por si só, equivalente a infarto com supra.'
                ],
                correctAnswer: 'O diagnóstico de OCA deve ser considerado utilizando critérios específicos, como os critérios de Sgarbossa modificados ou algoritmo de Barcelona.',
                explanation: 'O BRE mascara alterações típicas de isquemia no ECG, dificultando o diagnóstico de IAM. Por isso, critérios específicos, como os de Sgarbossa modificado ou algortimo de Barcelona, devem ser aplicados. Atualmente, as diretrizes não consideram o BRE novo isoladamente como equivalente de infarto.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q20m9',
                question: 'Em relação ao padrão de Wellens, assinale a alternativa CORRETA:',
                type: 'multiple_choice',
                options: [
                  'Caracteriza-se por supradesnivelamento do segmento ST em V2-V3, associado a ondas Q patológicas.',
                  'É um achado transitório, geralmente observado apenas durante episódios de dor torácica intensa.',
                  'Está associado a estenose crítica da artéria descendente anterior proximal, mesmo na ausência de supradesnivelamento de ST.',
                  'Representa um padrão benigno, sem risco aumentado de infarto extenso da parede anterior.'
                ],
                correctAnswer: 'Está associado a estenose crítica da artéria descendente anterior proximal, mesmo na ausência de supradesnivelamento de ST.',
                explanation: 'O padrão de Wellens é caracterizado por ondas T bifásicas ou profundamente invertidas em V2-V3, sem supradesnivelamento de ST. Ele indica estenose crítica da artéria descendente anterior proximal e representa risco iminente de infarto extenso da parede anterior se não tratado adequadamente.',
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
    id: 'modulo-10',
    courseId: 'mestre-do-ecg',
    title: 'Módulo 10 – Diagnóstico Diferencial do Supra de ST',
    description: 'Diagnóstico diferencial das elevações do segmento ST',
    order: 10,
    lessons: [
      {
        id: 'm10l1',
        moduleId: 'modulo-10',
        title: 'Diagnóstico diferencial do supra de ST',
        type: 'video',
        order: 1,
        duration: '40 min',
        content: {
          description: 'Causas de supradesnivelamento de ST e critérios diferenciais'
        }
      },
      {
        id: 'm10l2',
        moduleId: 'modulo-10',
        title: 'ECGs – Diagnóstico diferencial do supra de ST',
        type: 'video',
        order: 2,
        duration: '35 min',
        content: {
          description: 'Exercícios práticos de diagnóstico diferencial'
        }
      },
      {
        id: 'm10-quiz',
        moduleId: 'modulo-10',
        title: 'Questionário do Módulo 10',
        type: 'quiz',
        order: 3,
        duration: '35 min',
        content: {
          description: 'Avaliação sobre diagnóstico diferencial do supradesnivelamento de ST',
          quiz: {
            id: 'quiz-modulo-10',
            title: 'Questionário do Módulo 10 - Diagnóstico Diferencial do Supra de ST',
            description: 'Avaliação baseada no arquivo Excel: diagnóstico diferencial das elevações do segmento ST',
            passingScore: 75,
            timeLimit: 2100,
            questions: [
              {
                id: 'q1m10',
                question: 'São causas reconhecidas de supradesnivelamento do segmento ST, exceto:',
                type: 'multiple_choice',
                options: [
                  'Pericardite aguda.',
                  'Síndrome de Brugada.',
                  'Envenenamento por picada de escorpião.',
                  'intoxicação digitalica.'
                ],
                correctAnswer: 'intoxicação digitalica.',
                explanation: 'A intoxicação digitálica não causa supradesnivelamento do segmento ST, porque seu efeito eletrocardiográfico típico é a modificação da repolarização ventricular com infra do segmento ST em "colher".',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q2m10',
                question: 'São causas de supradesnivelamento do segmento ST, exceto:',
                type: 'multiple_choice',
                options: [
                  'Síndrome de Takotsubo.',
                  'Oclusão coronária aguda.',
                  'Aneurisma de ventrículo esquerdo.',
                  'Caridomiopatia hipertrófica.'
                ],
                correctAnswer: 'Caridomiopatia hipertrófica.',
                explanation: 'Na CMH, o ECG mostra com frequência ondas Q profundas (pseudo-infarto) e alterações secundárias da repolarização, como infradesnivelamento de ST e inversão de ondas T .',
                points: 3,
                difficulty: 'medium'
              },
              {
                id: 'q3m10',
                question: 'No diagnóstico diferencial entre supradesnivelamento normal e infarto agudo da parede anterior, qual ferramenta pode auxiliar na interpretação do ECG?',
                type: 'multiple_choice',
                options: [
                  'Critérios de Sgarbossa.',
                  'Índice de Morris.',
                  'Fórmula de 4 variáveis.',
                  'Escore de CHA₂DS₂-VA.'
                ],
                correctAnswer: 'Fórmula de 4 variáveis.',
                explanation: 'A fórmula de 4 variáveis foi desenvolvida para diferenciar o supra normal de uma oclusão da descendente anterior.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q4m10',
                question: 'O supradesnivelamento de ST pode ocorrer na presença de SVE ou BRE. Sobre esses achados, é correto afirmar:',
                type: 'multiple_choice',
                options: [
                  'Sempre indicam infarto agudo.',
                  'São esperados e seguem a regra da discordância apropriada.',
                  'Ocorrem apenas em derivação aVR.',
                  'Devem ser tratados como equivalentes de IAM.'
                ],
                correctAnswer: 'São esperados e seguem a regra da discordância apropriada.',
                explanation: 'Na SVE e no BRE, o supra de ST em V1–V3 com morfologia côncava representa a discordância apropriada e não deve ser interpretado automaticamente como IAM.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q5m10',
                question: 'No ECG, qual achado favorece o diagnóstico de pericardite aguda em vez de infarto agudo do miocárdio?',
                type: 'multiple_choice',
                options: [
                  'Supradesnivelamento localizado em território coronariano específico.',
                  'Presença de ondas Q patológicas.',
                  'Infradesnivelamento do PR.',
                  'Supradesnivelamento convexo do ST.'
                ],
                correctAnswer: 'Infradesnivelamento do PR.',
                explanation: 'O infradesnivelamento do PR é um achado característico e relativamente específico da pericardite aguda, enquanto o IAM costuma cursar com supradesnivelamento localizado e ondas Q patológicas.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q6m10',
                question: 'O aneurisma de ventrículo esquerdo, complicação de IAM prévio, apresenta no ECG:',
                type: 'multiple_choice',
                options: [
                  'Supradesnivelamento transitório e dinâmico do ST.',
                  'Supradesnivelamento persistente do ST com ondas Q patológicas.',
                  'Infradesnivelamento difuso do ST.',
                  'Normalização completa do ECG após semanas.'
                ],
                correctAnswer: 'Supradesnivelamento persistente do ST com ondas Q patológicas.',
                explanation: 'O aneurisma ventricular esquerdo causa supra persistente do ST nas derivações anteriores associado a ondas Q profundas e patológicas, sendo uma alteração estática, diferentemente do IAM.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q7m10',
                question: 'Qual característica pode ajudar a diferenciar síndrome de Takotsubo de infarto agudo do miocárdio com supra de ST?',
                type: 'multiple_choice',
                options: [
                  'Ausência de dor torácica.',
                  'O intervalo QTc > 500 ms.',
                  'Presença de ondas Q fixas.',
                  'Supradesnivelamento localizado em uma artéria coronária específica.'
                ],
                correctAnswer: 'O intervalo QTc > 500 ms.',
                explanation: 'A síndrome de Takotsubo frequentemente cursa com QTc prolongado (> 500 ms) na fase aguda.',
                points: 4,
                difficulty: 'medium'
              },
              {
                id: 'q8m10',
                question: 'Após cardioversão elétrica, qual afirmação sobre supradesnivelamento do segmento ST está mais correta?',
                type: 'multiple_choice',
                options: [
                  'É comum, persiste por mais de 24 horas e indica OCA que exige cateterismo emergente.',
                  'Pode ocorrer de forma transitória, geralmente sem alterações recíprocas e resolve-se rapidamente; deve ser interpretado à luz do contexto clínico.',
                  'A presença de supra após cardioversão exclui miopericardite.',
                  'O supra pós-cardioversão ocorre apenas em derivações inferiores e sempre acompanha ondas Q patológicas.'
                ],
                correctAnswer: 'Pode ocorrer de forma transitória, geralmente sem alterações recíprocas e resolve-se rapidamente; deve ser interpretado à luz do contexto clínico.',
                explanation: 'A cardioversão pode gerar supra de ST transitório por corrente de lesão elétrica, mais evidente nos vetores próximos aos eletrodos, sem padrão recíproco e regredindo em minutos a poucas horas. Persistência, evolução dinâmica ou quadro clínico compatível devem motivar investigação para OCA.',
                points: 5,
                difficulty: 'hard'
              },
              {
                id: 'q9m10',
                question: 'Homem de 60 anos, com dor torácica, apresenta ECG com supradesnivelamento persistente do ST em V1–V4 associado a complexos QS, sem evolução dinâmica nos exames seriados. O diagnóstico mais provável é:',
                type: 'multiple_choice',
                options: [
                  'IAM anteroapical.',
                  'Aneurisma de ventrículo esquerdo.',
                  'Pericardite aguda.',
                  'Takotsubo.'
                ],
                correctAnswer: 'Aneurisma de ventrículo esquerdo.',
                explanation: 'O supradesnivelamento persistente associado a ondas Q patológicas em derivações anteriores, sem evolução ao longo do tempo, é típico do aneurisma ventricular esquerdo.',
                points: 4,
                difficulty: 'hard'
              },
              {
                id: 'q10m10',
                question: 'Mulher de 65 anos, pós-menopausa, após estresse emocional intenso, apresenta dor torácica. O ECG mostra supradesnivelamento de ST em V2–V6 e QTc prolongado (> 500 ms). Qual o diagnóstico mais provável?',
                type: 'multiple_choice',
                options: [
                  'Infarto agudo da parede anterior.',
                  'Síndrome de Takotsubo.',
                  'Miocardite viral.',
                  'Repolarização precoce.'
                ],
                correctAnswer: 'Síndrome de Takotsubo.',
                explanation: 'O quadro clínico típico em mulheres pós-menopausa associado a estresse emocional, supra de ST em precordiais e QTc prolongado é altamente sugestivo de síndrome de Takotsubo. Entretanto, o diagnóstico de IAM deve ser afastado e a cineangiocoronariografia solicitada.',
                points: 4,
                difficulty: 'hard'
              }
            ]
          }
        }
      }
    ]
  }
]