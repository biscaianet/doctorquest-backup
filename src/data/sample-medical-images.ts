import { MedicalImage } from '@/types/game'

export const sampleMedicalImages: MedicalImage[] = [
  {
    id: 'ecg-001',
    title: 'ECG - Infarto Agudo do Miocárdio',
    description: 'ECG de 12 derivações mostrando sinais de IAMCSST',
    imageUrl: '/images/game/ecg-iamcsst.jpg',
    category: 'ecg',
    difficulty: 'medium',
    annotations: [
      {
        id: 'ann-1',
        x: 15,
        y: 25,
        width: 20,
        height: 15,
        label: 'Supradesnivelamento ST em DII',
        description: 'Elevação do segmento ST > 1mm em derivação inferior DII, sugestivo de infarto inferior',
        isPathological: true,
        category: 'st_elevation',
        points: 10
      },
      {
        id: 'ann-2',
        x: 15,
        y: 45,
        width: 20,
        height: 15,
        label: 'Supradesnivelamento ST em DIII',
        description: 'Elevação do segmento ST > 1mm em derivação inferior DIII',
        isPathological: true,
        category: 'st_elevation',
        points: 10
      },
      {
        id: 'ann-3',
        x: 15,
        y: 65,
        width: 20,
        height: 15,
        label: 'Supradesnivelamento ST em aVF',
        description: 'Elevação do segmento ST em aVF confirmando padrão de infarto inferior',
        isPathological: true,
        category: 'st_elevation',
        points: 10
      },
      {
        id: 'ann-4',
        x: 60,
        y: 25,
        width: 15,
        height: 12,
        label: 'Infradesnivelamento ST em aVL',
        description: 'Depressão recíproca do segmento ST em aVL',
        isPathological: true,
        category: 'reciprocal_changes',
        points: 15
      }
    ],
    metadata: {
      patientAge: 58,
      patientGender: 'M',
      clinicalHistory: 'Paciente masculino, 58 anos, com dor torácica típica há 2 horas, irradiada para braço esquerdo',
      technique: 'ECG 12 derivações',
      findings: [
        'Supradesnivelamento de ST em DII, DIII, aVF',
        'Infradesnivelamento recíproco em aVL',
        'Ritmo sinusal regular'
      ],
      diagnosis: 'Infarto Agudo do Miocárdio com Supradesnivelamento do Segmento ST (IAMCSST) de parede inferior',
      learningPoints: [
        'O IAMCSST inferior é caracterizado por elevação de ST em DII, DIII e aVF',
        'Mudanças recíprocas em aVL confirmam o diagnóstico',
        'Tempo é músculo: reperfusão urgente é essencial',
        'Investigar comprometimento de VD com V3R e V4R'
      ]
    }
  },
  {
    id: 'xray-001',
    title: 'Radiografia de Tórax - Pneumonia',
    description: 'Radiografia de tórax PA mostrando consolidação lobar',
    imageUrl: '/images/game/chest-xray-pneumonia.jpg',
    category: 'xray',
    difficulty: 'easy',
    annotations: [
      {
        id: 'ann-5',
        x: 35,
        y: 40,
        width: 25,
        height: 20,
        label: 'Consolidação LID',
        description: 'Área de consolidação no lobo inferior direito com broncograma aéreo',
        isPathological: true,
        category: 'consolidation',
        points: 15
      },
      {
        id: 'ann-6',
        x: 60,
        y: 55,
        width: 15,
        height: 10,
        label: 'Apagamento do seio costofrênico',
        description: 'Borramento do ângulo costofrênico direito sugerindo derrame pleural',
        isPathological: true,
        category: 'pleural_effusion',
        points: 10
      },
      {
        id: 'ann-7',
        x: 45,
        y: 15,
        width: 10,
        height: 8,
        label: 'Silhueta cardíaca normal',
        description: 'Contornos cardíacos preservados, índice cardiotorácico normal',
        isPathological: false,
        category: 'normal',
        points: 5
      }
    ],
    metadata: {
      patientAge: 45,
      patientGender: 'F',
      clinicalHistory: 'Paciente com febre, tosse produtiva e dispneia há 3 dias',
      technique: 'Radiografia de tórax PA e perfil',
      findings: [
        'Consolidação em lobo inferior direito',
        'Broncograma aéreo presente',
        'Pequeno derrame pleural à direita'
      ],
      diagnosis: 'Pneumonia bacteriana lobar - lobo inferior direito',
      learningPoints: [
        'Consolidação lobar é típica de pneumonia bacteriana',
        'Broncograma aéreo diferencia de atelectasia',
        'Derrame pleural pode acompanhar pneumonia',
        'Correlação clínica é essencial para o diagnóstico'
      ]
    }
  },
  {
    id: 'ecg-002',
    title: 'ECG - Fibrilação Atrial',
    description: 'ECG mostrando ritmo irregular característico',
    imageUrl: '/images/game/ecg-atrial-fib.jpg',
    category: 'ecg',
    difficulty: 'easy',
    annotations: [
      {
        id: 'ann-8',
        x: 10,
        y: 20,
        width: 80,
        height: 15,
        label: 'Ausência de ondas P',
        description: 'Linha de base irregular sem ondas P definidas',
        isPathological: true,
        category: 'rhythm',
        points: 15
      },
      {
        id: 'ann-9',
        x: 10,
        y: 40,
        width: 80,
        height: 20,
        label: 'Intervalos RR irregulares',
        description: 'Variação dos intervalos RR característica da fibrilação atrial',
        isPathological: true,
        category: 'rhythm',
        points: 15
      },
      {
        id: 'ann-10',
        x: 20,
        y: 65,
        width: 60,
        height: 10,
        label: 'Ondas fibrilatórias',
        description: 'Ondulações finas e irregulares da linha de base',
        isPathological: true,
        category: 'atrial_activity',
        points: 10
      }
    ],
    metadata: {
      patientAge: 72,
      patientGender: 'M',
      clinicalHistory: 'Paciente idoso com palpitações e dispneia aos esforços',
      technique: 'ECG 12 derivações',
      findings: [
        'Ritmo irregular',
        'Ausência de ondas P',
        'Ondas fibrilatórias presentes',
        'QRS estreito'
      ],
      diagnosis: 'Fibrilação Atrial com resposta ventricular controlada',
      learningPoints: [
        'FA é a arritmia sustentada mais comum',
        'Ausência de ondas P é característica',
        'Irregularidade dos intervalos RR é patognomônica',
        'Avaliar necessidade de anticoagulação (CHA2DS2-VASc)'
      ]
    }
  },
  {
    id: 'dermato-001',
    title: 'Lesão Pigmentada - Melanoma',
    description: 'Lesão pigmentada suspeita para análise dermatoscópica',
    imageUrl: '/images/game/melanoma-lesion.jpg',
    category: 'dermatology',
    difficulty: 'hard',
    annotations: [
      {
        id: 'ann-11',
        x: 30,
        y: 25,
        width: 40,
        height: 50,
        label: 'Assimetria',
        description: 'Lesão com forma assimétrica - critério A do ABCDE',
        isPathological: true,
        category: 'asymmetry',
        points: 20
      },
      {
        id: 'ann-12',
        x: 25,
        y: 20,
        width: 50,
        height: 60,
        label: 'Bordas irregulares',
        description: 'Contornos irregulares e mal definidos - critério B do ABCDE',
        isPathological: true,
        category: 'border',
        points: 20
      },
      {
        id: 'ann-13',
        x: 35,
        y: 30,
        width: 30,
        height: 40,
        label: 'Múltiplas cores',
        description: 'Variação de cor com tons marrom, preto e azul - critério C do ABCDE',
        isPathological: true,
        category: 'color',
        points: 20
      },
      {
        id: 'ann-14',
        x: 45,
        y: 40,
        width: 10,
        height: 15,
        label: 'Área amelanótica',
        description: 'Área sem pigmentação dentro da lesão',
        isPathological: true,
        category: 'depigmentation',
        points: 15
      }
    ],
    metadata: {
      patientAge: 52,
      patientGender: 'F',
      clinicalHistory: 'Lesão que mudou de aspecto nos últimos 6 meses, com crescimento e mudança de cor',
      technique: 'Dermatoscopia digital',
      findings: [
        'Lesão assimétrica',
        'Bordas irregulares',
        'Múltiplas colorações',
        'Diâmetro > 6mm',
        'Evolução relatada'
      ],
      diagnosis: 'Lesão pigmentada suspeita - indicada biópsia excisional',
      learningPoints: [
        'Critérios ABCDE são fundamentais na avaliação',
        'Assimetria, bordas irregulares e múltiplas cores são sinais de alerta',
        'História de mudança recente é muito suspeita',
        'Dermatoscopia melhora a acurácia diagnóstica',
        'Biópsia excisional é o padrão-ouro para diagnóstico'
      ]
    }
  },
  {
    id: 'ct-001',
    title: 'TC Crânio - AVC Isquêmico',
    description: 'Tomografia computadorizada de crânio sem contraste',
    imageUrl: '/images/game/ct-stroke.jpg',
    category: 'ct',
    difficulty: 'medium',
    annotations: [
      {
        id: 'ann-15',
        x: 40,
        y: 35,
        width: 25,
        height: 20,
        label: 'Hipodensidade MCA esquerda',
        description: 'Área de hipodensidade no território da artéria cerebral média esquerda',
        isPathological: true,
        category: 'infarct',
        points: 25
      },
      {
        id: 'ann-16',
        x: 35,
        y: 50,
        width: 15,
        height: 10,
        label: 'Apagamento dos sulcos',
        description: 'Perda da diferenciação entre substância branca e cinzenta',
        isPathological: true,
        category: 'edema',
        points: 15
      },
      {
        id: 'ann-17',
        x: 45,
        y: 30,
        width: 8,
        height: 12,
        label: 'Sinal da ACM hiperdensa',
        description: 'Hiperdensidade da artéria cerebral média sugerindo trombo',
        isPathological: true,
        category: 'vessel_sign',
        points: 20
      }
    ],
    metadata: {
      patientAge: 68,
      patientGender: 'M',
      clinicalHistory: 'Início súbito de hemiparesia direita e afasia há 4 horas',
      technique: 'TC de crânio sem contraste',
      findings: [
        'Hipodensidade em território da ACM esquerda',
        'Sinal da ACM hiperdensa',
        'Apagamento de sulcos corticais',
        'Ausência de sangramento'
      ],
      diagnosis: 'AVC isquêmico agudo - território da artéria cerebral média esquerda',
      learningPoints: [
        'TC inicial pode ser normal nas primeiras 6 horas',
        'Sinal da ACM hiperdensa indica trombo arterial',
        'Apagamento de sulcos sugere edema cerebral',
        'Janela terapêutica para trombólise é crucial',
        'Angiotomografia pode ser necessária para avaliação vascular'
      ]
    }
  }
]

// Função para buscar imagens por categoria
export const getImagesByCategory = (category: string) => {
  return sampleMedicalImages.filter(image => image.category === category)
}

// Função para buscar imagens por dificuldade
export const getImagesByDifficulty = (difficulty: 'easy' | 'medium' | 'hard') => {
  return sampleMedicalImages.filter(image => image.difficulty === difficulty)
}

// Função para buscar uma imagem aleatória
export const getRandomImage = () => {
  const randomIndex = Math.floor(Math.random() * sampleMedicalImages.length)
  return sampleMedicalImages[randomIndex]
}

// Função para buscar uma imagem por ID
export const getImageById = (id: string) => {
  return sampleMedicalImages.find(image => image.id === id)
}