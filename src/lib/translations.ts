// Sistema simples de tradução - apenas textos da aplicação
export type Language = 'pt' | 'en' | 'es';

export const translations = {
  // Navegação
  navigation: {
    resources: {
      pt: 'Recursos',
      en: 'Resources',
      es: 'Recursos'
    },
    about: {
      pt: 'Sobre',
      en: 'About',
      es: 'Acerca de'
    },
    ebooks: {
      pt: 'E-books',
      en: 'E-books',
      es: 'E-books'
    },
    dashboard: {
      pt: 'Dashboard',
      en: 'Dashboard',
      es: 'Dashboard'
    },
    profile: {
      pt: 'Perfil',
      en: 'Profile',
      es: 'Perfil'
    },
    signin: {
      pt: 'Entrar',
      en: 'Sign In',
      es: 'Iniciar Sesión'
    },
    getStarted: {
      pt: 'Começar Agora',
      en: 'Get Started',
      es: 'Comenzar Ahora'
    },
    comingSoon: {
      pt: 'Em breve',
      en: 'Coming soon',
      es: 'Próximamente'
    },
    home: {
      pt: 'Início',
      en: 'Home',
      es: 'Inicio'
    },
    back: {
      pt: 'Voltar',
      en: 'Back',
      es: 'Volver'
    }
  },

  // Navbar
  navbar: {
    courses: {
      pt: 'Cursos',
      en: 'Courses',
      es: 'Cursos'
    },
    quiz: {
      pt: 'Quiz',
      en: 'Quiz',
      es: 'Cuestionarios'
    },
    game: {
      pt: 'Jogo',
      en: 'Game',
      es: 'Juego'
    },
    achievements: {
      pt: 'Conquistas',
      en: 'Achievements',
      es: 'Logros'
    },
    register: {
      pt: 'Registrar',
      en: 'Sign Up',
      es: 'Registrarse'
    },
    searchPlaceholder: {
      pt: 'Pesquisar cursos, quizzes...',
      en: 'Search courses, quizzes...',
      es: 'Buscar cursos, cuestionarios...'
    },
    settings: {
      pt: 'Configurações',
      en: 'Settings',
      es: 'Configuraciones'
    },
    signout: {
      pt: 'Sair',
      en: 'Sign Out',
      es: 'Cerrar Sesión'
    },
    language: {
      pt: 'Idioma',
      en: 'Language',
      es: 'Idioma'
    }
  },

  // Hero Section
  hero: {
    subtitle: {
      pt: 'Plataforma de Educação Médica',
      en: 'Medical Education Platform',
      es: 'Plataforma de Educación Médica'
    },
    title1: {
      pt: 'Aprenda Medicina com',
      en: 'Learn Medicine with',
      es: 'Aprende Medicina con'
    },
    title2: {
      pt: 'Excelência',
      en: 'Excellence',
      es: 'Excelencia'
    },
    description: {
      pt: 'Cursos interativos, quizzes personalizados e jogos de análise de imagens médicas. Tudo em uma plataforma gamificada para acelerar seu aprendizado.',
      en: 'Interactive courses, personalized quizzes and medical image analysis games. Everything on a gamified platform to accelerate your learning.',
      es: 'Cursos interactivos, cuestionarios personalizados y juegos de análisis de imágenes médicas. Todo en una plataforma gamificada para acelerar tu aprendizaje.'
    },
    cta1: {
      pt: 'Conheça a Plataforma',
      en: 'Discover the Platform',
      es: 'Conoce la Plataforma'
    },
    cta2: {
      pt: 'Já tenho conta',
      en: 'I already have an account',
      es: 'Ya tengo cuenta'
    }
  },

  // Stats
  stats: {
    students: {
      pt: 'Estudantes',
      en: 'Students',
      es: 'Estudiantes'
    },
    questions: {
      pt: 'Questões',
      en: 'Questions',
      es: 'Preguntas'
    },
    courses: {
      pt: 'Cursos',
      en: 'Courses',
      es: 'Cursos'
    }
  },

  // Features Section
  features: {
    title: {
      pt: 'Recursos Poderosos',
      en: 'Powerful Features',
      es: 'Características Poderosas'
    },
    subtitle: {
      pt: 'Tudo que você precisa para dominar a medicina',
      en: 'Everything you need to master medicine',
      es: 'Todo lo que necesitas para dominar la medicina'
    },
    interactive_courses: {
      title: {
        pt: 'Cursos Interativos',
        en: 'Interactive Courses',
        es: 'Cursos Interactivos'
      },
      description: {
        pt: 'Aprenda com vídeos, PDFs e conteúdo interativo criado por especialistas.',
        en: 'Learn with videos, PDFs and interactive content created by specialists.',
        es: 'Aprende con videos, PDFs y contenido interactivo creado por especialistas.'
      }
    },
    adaptive_quizzes: {
      title: {
        pt: 'Quizzes Adaptativos',
        en: 'Adaptive Quizzes',
        es: 'Cuestionarios Adaptativos'
      },
      description: {
        pt: 'Teste seus conhecimentos com questões que se adaptam ao seu nível.',
        en: 'Test your knowledge with questions that adapt to your level.',
        es: 'Prueba tus conocimientos con preguntas que se adaptan a tu nivel.'
      }
    },
    image_analysis: {
      title: {
        pt: 'Análise de Imagens',
        en: 'Image Analysis',
        es: 'Análisis de Imágenes'
      },
      description: {
        pt: 'Jogos interativos para análise de exames e imagens médicas.',
        en: 'Interactive games for medical exam and image analysis.',
        es: 'Juegos interactivos para análisis de exámenes e imágenes médicas.'
      }
    },
    gamification: {
      title: {
        pt: 'Gamificação',
        en: 'Gamification',
        es: 'Gamificación'
      },
      description: {
        pt: 'Conquiste badges, suba de nível e compete com outros estudantes.',
        en: 'Earn badges, level up and compete with other students.',
        es: 'Conquista insignias, sube de nivel y compite con otros estudiantes.'
      }
    },
    community: {
      title: {
        pt: 'Comunidade',
        en: 'Community',
        es: 'Comunidad'
      },
      description: {
        pt: 'Conecte-se com outros estudantes e compartilhe conhecimento.',
        en: 'Connect with other students and share knowledge.',
        es: 'Conéctate con otros estudiantes y comparte conocimiento.'
      }
    },
    specialists: {
      title: {
        pt: 'Especialistas',
        en: 'Specialists',
        es: 'Especialistas'
      },
      description: {
        pt: 'Conteúdo criado por médicos especialistas e professores renomados.',
        en: 'Content created by specialist physicians and renowned professors.',
        es: 'Contenido creado por médicos especialistas y profesores reconocidos.'
      }
    }
  },

  // CTA Section
  cta: {
    title: {
      pt: 'Pronto para Começar?',
      en: 'Ready to Get Started?',
      es: '¿Listo para Comenzar?'
    },
    description: {
      pt: 'Junte-se a milhares de estudantes que já transformaram seus estudos com o DoctorQuest.',
      en: 'Join thousands of students who have already transformed their studies with DoctorQuest.',
      es: 'Únete a miles de estudiantes que ya han transformado sus estudios con DoctorQuest.'
    },
    button: {
      pt: 'Conheça a Plataforma',
      en: 'Discover the Platform',
      es: 'Conoce la Plataforma'
    }
  },

  // Footer
  footer: {
    description: {
      pt: 'Transformando a educação médica através da tecnologia.',
      en: 'Transforming medical education through technology.',
      es: 'Transformando la educación médica a través de la tecnología.'
    },
    privacy: {
      pt: 'Privacidade',
      en: 'Privacy',
      es: 'Privacidad'
    },
    terms: {
      pt: 'Termos',
      en: 'Terms',
      es: 'Términos'
    },
    contact: {
      pt: 'Contato',
      en: 'Contact',
      es: 'Contacto'
    },
    copyright: {
      pt: '© 2024 DoctorQuest. Todos os direitos reservados.',
      en: '© 2024 DoctorQuest. All rights reserved.',
      es: '© 2024 DoctorQuest. Todos los derechos reservados.'
    }
  },

  // Language Selector
  language: {
    portuguese: {
      pt: 'Português',
      en: 'Portuguese',
      es: 'Portugués'
    },
    english: {
      pt: 'Inglês',
      en: 'English',
      es: 'Inglés'
    },
    spanish: {
      pt: 'Espanhol',
      en: 'Spanish',
      es: 'Español'
    }
  },

  // Authentication Pages
  auth: {
    login: {
      title: {
        pt: 'Entrar no DoctorQuest',
        en: 'Sign in to DoctorQuest',
        es: 'Iniciar sesión en DoctorQuest'
      },
      subtitle: {
        pt: 'Entre na sua conta para continuar aprendendo',
        en: 'Sign in to your account to continue learning',
        es: 'Inicia sesión en tu cuenta para continuar aprendiendo'
      },
      supabaseAuth: {
        pt: '🔐 Autenticação Supabase',
        en: '🔐 Supabase Authentication',
        es: '🔐 Autenticación Supabase'
      },
      supabaseDescription: {
        pt: 'Use suas credenciais reais ou crie uma nova conta',
        en: 'Use your real credentials or create a new account',
        es: 'Usa tus credenciales reales o crea una nueva cuenta'
      },
      emailLabel: {
        pt: 'Email',
        en: 'Email',
        es: 'Email'
      },
      emailPlaceholder: {
        pt: 'seu@email.com',
        en: 'your@email.com',
        es: 'tu@email.com'
      },
      passwordLabel: {
        pt: 'Senha',
        en: 'Password',
        es: 'Contraseña'
      },
      passwordPlaceholder: {
        pt: 'Sua senha',
        en: 'Your password',
        es: 'Tu contraseña'
      },
      rememberMe: {
        pt: 'Lembrar de mim',
        en: 'Remember me',
        es: 'Recordarme'
      },
      forgotPassword: {
        pt: 'Esqueceu a senha?',
        en: 'Forgot password?',
        es: '¿Olvidaste la contraseña?'
      },
      signInButton: {
        pt: 'Entrar',
        en: 'Sign in',
        es: 'Iniciar sesión'
      },
      signingIn: {
        pt: 'Entrando...',
        en: 'Signing in...',
        es: 'Iniciando sesión...'
      },
      noAccount: {
        pt: 'Não tem uma conta?',
        en: 'Don\'t have an account?',
        es: '¿No tienes una cuenta?'
      },
      signUpLink: {
        pt: 'Registre-se',
        en: 'Sign up',
        es: 'Regístrate'
      },
      errors: {
        emailRequired: {
          pt: 'Email é obrigatório',
          en: 'Email is required',
          es: 'El email es obligatorio'
        },
        emailInvalid: {
          pt: 'Email inválido',
          en: 'Invalid email',
          es: 'Email inválido'
        },
        passwordRequired: {
          pt: 'Senha é obrigatória',
          en: 'Password is required',
          es: 'La contraseña es obligatoria'
        },
        passwordTooShort: {
          pt: 'Senha deve ter pelo menos 6 caracteres',
          en: 'Password must be at least 6 characters',
          es: 'La contraseña debe tener al menos 6 caracteres'
        }
      }
    },
    register: {
      title: {
        pt: 'Criar Conta no DoctorQuest',
        en: 'Create DoctorQuest Account',
        es: 'Crear Cuenta en DoctorQuest'
      },
      subtitle: {
        pt: 'Crie sua conta e comece a aprender hoje',
        en: 'Create your account and start learning today',
        es: 'Crea tu cuenta y comienza a aprender hoy'
      },
      nameLabel: {
        pt: 'Nome Completo',
        en: 'Full Name',
        es: 'Nombre Completo'
      },
      namePlaceholder: {
        pt: 'Seu nome completo',
        en: 'Your full name',
        es: 'Tu nombre completo'
      },
      emailLabel: {
        pt: 'Email',
        en: 'Email',
        es: 'Email'
      },
      emailPlaceholder: {
        pt: 'seu@email.com',
        en: 'your@email.com',
        es: 'tu@email.com'
      },
      passwordLabel: {
        pt: 'Senha',
        en: 'Password',
        es: 'Contraseña'
      },
      passwordPlaceholder: {
        pt: 'Crie uma senha forte',
        en: 'Create a strong password',
        es: 'Crea una contraseña fuerte'
      },
      confirmPasswordLabel: {
        pt: 'Confirmar Senha',
        en: 'Confirm Password',
        es: 'Confirmar Contraseña'
      },
      confirmPasswordPlaceholder: {
        pt: 'Confirme sua senha',
        en: 'Confirm your password',
        es: 'Confirma tu contraseña'
      },
      termsPrefix: {
        pt: 'Eu concordo com os',
        en: 'I agree to the',
        es: 'Acepto los'
      },
      termsOfUse: {
        pt: 'Termos de Uso',
        en: 'Terms of Use',
        es: 'Términos de Uso'
      },
      termsAnd: {
        pt: 'e',
        en: 'and',
        es: 'y'
      },
      privacyPolicy: {
        pt: 'Política de Privacidade',
        en: 'Privacy Policy',
        es: 'Política de Privacidad'
      },
      createAccountButton: {
        pt: 'Criar Conta',
        en: 'Create Account',
        es: 'Crear Cuenta'
      },
      creatingAccount: {
        pt: 'Criando conta...',
        en: 'Creating account...',
        es: 'Creando cuenta...'
      },
      orDivider: {
        pt: 'ou',
        en: 'or',
        es: 'o'
      },
      googleSignUp: {
        pt: 'Registrar com Google',
        en: 'Sign up with Google',
        es: 'Registrarse con Google'
      },
      hasAccount: {
        pt: 'Já tem uma conta?',
        en: 'Already have an account?',
        es: '¿Ya tienes una cuenta?'
      },
      signInLink: {
        pt: 'Faça login',
        en: 'Sign in',
        es: 'Iniciar sesión'
      },
      errors: {
        nameRequired: {
          pt: 'Nome é obrigatório',
          en: 'Name is required',
          es: 'El nombre es obligatorio'
        },
        nameTooShort: {
          pt: 'Nome deve ter pelo menos 2 caracteres',
          en: 'Name must be at least 2 characters',
          es: 'El nombre debe tener al menos 2 caracteres'
        },
        emailRequired: {
          pt: 'Email é obrigatório',
          en: 'Email is required',
          es: 'El email es obligatorio'
        },
        emailInvalid: {
          pt: 'Email inválido',
          en: 'Invalid email',
          es: 'Email inválido'
        },
        passwordRequired: {
          pt: 'Senha é obrigatória',
          en: 'Password is required',
          es: 'La contraseña es obligatoria'
        },
        passwordTooWeak: {
          pt: 'Senha deve ter pelo menos 8 caracteres, incluindo maiúscula, minúscula e número',
          en: 'Password must be at least 8 characters, including uppercase, lowercase and number',
          es: 'La contraseña debe tener al menos 8 caracteres, incluir mayúscula, minúscula y número'
        },
        confirmPasswordRequired: {
          pt: 'Confirmação de senha é obrigatória',
          en: 'Password confirmation is required',
          es: 'La confirmación de contraseña es obligatoria'
        },
        passwordsDontMatch: {
          pt: 'Senhas não coincidem',
          en: 'Passwords don\'t match',
          es: 'Las contraseñas no coinciden'
        },
        emailInUse: {
          pt: 'Este email já está em uso',
          en: 'This email is already in use',
          es: 'Este email ya está en uso'
        },
        passwordProblem: {
          pt: 'Problema com a senha',
          en: 'Password problem',
          es: 'Problema con la contraseña'
        }
      },
      toast: {
        googleNotImplemented: {
          pt: 'Registro com Google ainda não implementado',
          en: 'Google registration not yet implemented',
          es: 'Registro con Google aún no implementado'
        }
      }
    },
    verifyEmail: {
      title: {
        pt: 'Verifique seu email',
        en: 'Verify your email',
        es: 'Verifica tu email'
      },
      confirmationSent: {
        pt: 'Enviamos um link de confirmação para',
        en: 'We sent a confirmation link to',
        es: 'Enviamos un enlace de confirmación a'
      },
      instructions: {
        pt: 'Clique no link no email para confirmar sua conta e fazer login.',
        en: 'Click the link in the email to confirm your account and sign in.',
        es: 'Haz clic en el enlace del email para confirmar tu cuenta e iniciar sesión.'
      },
      didNotReceive: {
        pt: 'Não recebeu o email? Verifique sua caixa de spam ou',
        en: 'Didn\'t receive the email? Check your spam folder or',
        es: '¿No recibiste el email? Revisa tu carpeta de spam o'
      },
      resendButton: {
        pt: 'Reenviar email de confirmação',
        en: 'Resend confirmation email',
        es: 'Reenviar email de confirmación'
      },
      backToLogin: {
        pt: 'Voltar para login',
        en: 'Back to login',
        es: 'Volver al login'
      },
      loading: {
        pt: 'Carregando...',
        en: 'Loading...',
        es: 'Cargando...'
      }
    }
  },

  // Dashboard Page
  dashboard: {
    loading: {
      pt: 'Carregando dashboard...',
      en: 'Loading dashboard...',
      es: 'Cargando dashboard...'
    },
    unauthorized: {
      title: {
        pt: 'Acesso não autorizado',
        en: 'Unauthorized access',
        es: 'Acceso no autorizado'
      },
      description: {
        pt: 'Você precisa estar logado para acessar o dashboard.',
        en: 'You need to be logged in to access the dashboard.',
        es: 'Necesitas estar conectado para acceder al dashboard.'
      },
      loginButton: {
        pt: 'Fazer Login',
        en: 'Sign In',
        es: 'Iniciar Sesión'
      }
    },
    greeting: {
      pt: 'Olá',
      en: 'Hello',
      es: 'Hola'
    },
    subtitle: {
      pt: 'Continue sua jornada de aprendizado médico',
      en: 'Continue your medical learning journey',
      es: 'Continúa tu jornada de aprendizaje médico'
    },
    streak: {
      pt: 'dias de sequência!',
      en: 'day streak!',
      es: 'días de racha!'
    },
    stats: {
      completedCourses: {
        pt: 'Cursos Concluídos',
        en: 'Completed Courses',
        es: 'Cursos Completados'
      },
      quizAverage: {
        pt: 'Média dos Quiz',
        en: 'Quiz Average',
        es: 'Promedio de Cuestionarios'
      },
      studyHours: {
        pt: 'Horas de Estudo',
        en: 'Study Hours',
        es: 'Horas de Estudio'
      },
      achievements: {
        pt: 'Conquistas',
        en: 'Achievements',
        es: 'Logros'
      }
    },
    continueLearning: {
      title: {
        pt: 'Continue Aprendendo',
        en: 'Continue Learning',
        es: 'Continúa Aprendiendo'
      },
      viewAll: {
        pt: 'Ver todos',
        en: 'View all',
        es: 'Ver todos'
      },
      completed: {
        pt: 'concluído',
        en: 'completed',
        es: 'completado'
      },
      continueButton: {
        pt: 'Continuar',
        en: 'Continue',
        es: 'Continuar'
      },
      noCourses: {
        title: {
          pt: 'Nenhum curso iniciado',
          en: 'No courses started',
          es: 'Ningún curso iniciado'
        },
        description: {
          pt: 'Explore nossos cursos e comece a aprender hoje!',
          en: 'Explore our courses and start learning today!',
          es: '¡Explora nuestros cursos y comienza a aprender hoy!'
        },
        button: {
          pt: 'Explorar Cursos',
          en: 'Explore Courses',
          es: 'Explorar Cursos'
        }
      }
    },
    weeklyProgress: {
      title: {
        pt: 'Progresso da Semana',
        en: 'Weekly Progress',
        es: 'Progreso Semanal'
      },
      totalWeek: {
        pt: 'Total da semana:',
        en: 'Week total:',
        es: 'Total de la semana:'
      },
      days: {
        sunday: {
          pt: 'Dom',
          en: 'Sun',
          es: 'Dom'
        },
        monday: {
          pt: 'Seg',
          en: 'Mon',
          es: 'Lun'
        },
        tuesday: {
          pt: 'Ter',
          en: 'Tue',
          es: 'Mar'
        },
        wednesday: {
          pt: 'Qua',
          en: 'Wed',
          es: 'Mié'
        },
        thursday: {
          pt: 'Qui',
          en: 'Thu',
          es: 'Jue'
        },
        friday: {
          pt: 'Sex',
          en: 'Fri',
          es: 'Vie'
        },
        saturday: {
          pt: 'Sáb',
          en: 'Sat',
          es: 'Sáb'
        }
      }
    },
    overallProgress: {
      title: {
        pt: 'Progresso Geral',
        en: 'Overall Progress',
        es: 'Progreso General'
      },
      coursesInProgress: {
        pt: 'cursos em progresso',
        en: 'courses in progress',
        es: 'cursos en progreso'
      }
    },
    recentAchievements: {
      title: {
        pt: 'Conquistas Recentes',
        en: 'Recent Achievements',
        es: 'Logros Recientes'
      },
      viewAll: {
        pt: 'Ver todas',
        en: 'View all',
        es: 'Ver todos'
      },
      noAchievements: {
        title: {
          pt: 'Nenhuma conquista ainda',
          en: 'No achievements yet',
          es: 'Aún no hay logros'
        },
        description: {
          pt: 'Complete cursos e quizzes para desbloquear conquistas!',
          en: 'Complete courses and quizzes to unlock achievements!',
          es: '¡Completa cursos y cuestionarios para desbloquear logros!'
        }
      }
    },
    quickActions: {
      title: {
        pt: 'Ações Rápidas',
        en: 'Quick Actions',
        es: 'Acciones Rápidas'
      },
      takeQuiz: {
        pt: 'Fazer Quiz',
        en: 'Take Quiz',
        es: 'Hacer Cuestionario'
      },
      imageGame: {
        pt: 'Jogo de Imagens',
        en: 'Image Game',
        es: 'Juego de Imágenes'
      },
      exploreCourses: {
        pt: 'Explorar Cursos',
        en: 'Explore Courses',
        es: 'Explorar Cursos'
      }
    }
  },

  // Profile Page
  profile: {
    title: {
      pt: 'Meu Perfil',
      en: 'My Profile',
      es: 'Mi Perfil'
    },
    editButton: {
      pt: 'Editar Perfil',
      en: 'Edit Profile',
      es: 'Editar Perfil'
    },
    saveButton: {
      pt: 'Salvar',
      en: 'Save',
      es: 'Guardar'
    },
    cancelButton: {
      pt: 'Cancelar',
      en: 'Cancel',
      es: 'Cancelar'
    },
    defaultUser: {
      pt: 'Usuário',
      en: 'User',
      es: 'Usuario'
    },
    badges: {
      student: {
        pt: 'Estudante',
        en: 'Student',
        es: 'Estudiante'
      },
      level: {
        pt: 'Nível 3',
        en: 'Level 3',
        es: 'Nivel 3'
      }
    },
    memberSince: {
      pt: 'Membro desde',
      en: 'Member since',
      es: 'Miembro desde'
    },
    statistics: {
      title: {
        pt: 'Estatísticas',
        en: 'Statistics',
        es: 'Estadísticas'
      },
      completedCourses: {
        pt: 'Cursos Completados',
        en: 'Completed Courses',
        es: 'Cursos Completados'
      },
      quizzesCompleted: {
        pt: 'Quiz Realizados',
        en: 'Quizzes Completed',
        es: 'Cuestionarios Completados'
      },
      achievements: {
        pt: 'Conquistas',
        en: 'Achievements',
        es: 'Logros'
      },
      totalScore: {
        pt: 'Pontuação Total',
        en: 'Total Score',
        es: 'Puntuación Total'
      }
    },
    personalInfo: {
      title: {
        pt: 'Informações Pessoais',
        en: 'Personal Information',
        es: 'Información Personal'
      },
      fullName: {
        pt: 'Nome Completo',
        en: 'Full Name',
        es: 'Nombre Completo'
      },
      email: {
        pt: 'Email',
        en: 'Email',
        es: 'Email'
      },
      phone: {
        pt: 'Telefone',
        en: 'Phone',
        es: 'Teléfono'
      },
      phonePlaceholder: {
        pt: '(11) 99999-9999',
        en: '(11) 99999-9999',
        es: '(11) 99999-9999'
      },
      location: {
        pt: 'Localização',
        en: 'Location',
        es: 'Ubicación'
      },
      locationPlaceholder: {
        pt: 'Cidade, Estado',
        en: 'City, State',
        es: 'Ciudad, Estado'
      },
      aboutMe: {
        pt: 'Sobre Mim',
        en: 'About Me',
        es: 'Acerca de Mí'
      },
      bioPlaceholder: {
        pt: 'Conte um pouco sobre você...',
        en: 'Tell us a little about yourself...',
        es: 'Cuéntanos un poco sobre ti...'
      }
    },
    security: {
      title: {
        pt: 'Configurações de Segurança',
        en: 'Security Settings',
        es: 'Configuraciones de Seguridad'
      },
      changePassword: {
        title: {
          pt: 'Alterar Senha',
          en: 'Change Password',
          es: 'Cambiar Contraseña'
        },
        description: {
          pt: 'Atualize sua senha regularmente',
          en: 'Update your password regularly',
          es: 'Actualiza tu contraseña regularmente'
        },
        button: {
          pt: 'Alterar',
          en: 'Change',
          es: 'Cambiar'
        }
      },
      twoFactor: {
        title: {
          pt: 'Autenticação de Dois Fatores',
          en: 'Two-Factor Authentication',
          es: 'Autenticación de Dos Factores'
        },
        description: {
          pt: 'Adicione uma camada extra de segurança',
          en: 'Add an extra layer of security',
          es: 'Añade una capa extra de seguridad'
        },
        button: {
          pt: 'Configurar',
          en: 'Configure',
          es: 'Configurar'
        }
      }
    }
  },

  // Subscription/Pricing Page
  subscription: {
    header: {
      back: {
        pt: 'Voltar',
        en: 'Back',
        es: 'Volver'
      },
      signin: {
        pt: 'Entrar',
        en: 'Sign In',
        es: 'Iniciar Sesión'
      },
      dashboard: {
        pt: 'Dashboard',
        en: 'Dashboard',
        es: 'Dashboard'
      }
    },
    hero: {
      badge: {
        pt: 'Planos DoctorQuest',
        en: 'DoctorQuest Plans',
        es: 'Planes DoctorQuest'
      },
      title: {
        pt: 'Escolha seu Plano Ideal',
        en: 'Choose Your Ideal Plan',
        es: 'Elige tu Plan Ideal'
      },
      subtitle: {
        pt: 'Tenha acesso completo à plataforma de educação médica mais avançada do Brasil. Estude no seu ritmo e alcance a excelência.',
        en: 'Get complete access to Brazil\'s most advanced medical education platform. Study at your own pace and achieve excellence.',
        es: 'Ten acceso completo a la plataforma de educación médica más avanzada de Brasil. Estudia a tu ritmo y alcanza la excelencia.'
      }
    },
    benefits: {
      courses: {
        title: {
          pt: '50+ Cursos',
          en: '50+ Courses',
          es: '50+ Cursos'
        },
        description: {
          pt: 'Especialidades médicas',
          en: 'Medical specialties',
          es: 'Especialidades médicas'
        }
      },
      questions: {
        title: {
          pt: '500+ Questões',
          en: '500+ Questions',
          es: '500+ Preguntas'
        },
        description: {
          pt: 'Quiz adaptativos',
          en: 'Adaptive quizzes',
          es: 'Cuestionarios adaptativos'
        }
      },
      gamification: {
        title: {
          pt: 'Gamificação',
          en: 'Gamification',
          es: 'Gamificación'
        },
        description: {
          pt: 'Conquistas e badges',
          en: 'Achievements and badges',
          es: 'Logros e insignias'
        }
      },
      certificates: {
        title: {
          pt: 'Certificados',
          en: 'Certificates',
          es: 'Certificados'
        },
        description: {
          pt: 'Válidos nacionalmente',
          en: 'Nationally valid',
          es: 'Válidos nacionalmente'
        }
      }
    },
    plans: {
      popular: {
        pt: 'Mais Popular',
        en: 'Most Popular',
        es: 'Más Popular'
      },
      annual: {
        name: {
          pt: 'Assinatura Anual',
          en: 'Annual Subscription',
          es: 'Suscripción Anual'
        },
        duration: {
          pt: '12 meses',
          en: '12 months',
          es: '12 meses'
        },
        description: {
          pt: 'Ideal para estudantes que querem acelerar seus estudos',
          en: 'Ideal for students who want to accelerate their studies',
          es: 'Ideal para estudiantes que quieren acelerar sus estudios'
        },
        installments: {
          pt: 'ou 12x de R$ 149,70',
          en: 'or 12x of $29.94',
          es: 'o 12x de $149.70'
        },
        monthly: {
          pt: '/mês (à vista)',
          en: '/month (upfront)',
          es: '/mes (al contado)'
        }
      },
      triennial: {
        name: {
          pt: 'Assinatura PRO (3 anos)',
          en: 'PRO Subscription (3 years)',
          es: 'Suscripción PRO (3 años)'
        },
        duration: {
          pt: '36 meses (3 anos)',
          en: '36 months (3 years)',
          es: '36 meses (3 años)'
        },
        description: {
          pt: 'Melhor custo-benefício para formação completa',
          en: 'Best cost-benefit for complete training',
          es: 'Mejor costo-beneficio para formación completa'
        },
        installments: {
          pt: 'ou 12x de R$ 245,70',
          en: 'or 12x of $49.14',
          es: 'o 12x de $245.70'
        },
        monthly: {
          pt: '/mês (à vista)',
          en: '/month (upfront)',
          es: '/mes (al contado)'
        }
      },
      features: {
        allCourses: {
          pt: 'Todos os cursos e módulos',
          en: 'All courses and modules',
          es: 'Todos los cursos y módulos'
        },
        unlimitedQuizzes: {
          pt: 'Quiz interativos ilimitados',
          en: 'Unlimited interactive quizzes',
          es: 'Cuestionarios interactivos ilimitados'
        },
        imageAnalysis: {
          pt: 'Jogo de análise de imagens médicas',
          en: 'Medical image analysis game',
          es: 'Juego de análisis de imágenes médicas'
        },
        achievements: {
          pt: 'Conquistas e gamificação',
          en: 'Achievements and gamification',
          es: 'Logros y gamificación'
        },
        support: {
          pt: 'Suporte técnico',
          en: 'Technical support',
          es: 'Soporte técnico'
        },
        updates: {
          pt: 'Atualizações de conteúdo',
          en: 'Content updates',
          es: 'Actualizaciones de contenido'
        },
        prioritySupport: {
          pt: 'Suporte técnico prioritário',
          en: 'Priority technical support',
          es: 'Soporte técnico prioritario'
        },
        earlyAccess: {
          pt: 'Acesso antecipado a novos recursos',
          en: 'Early access to new features',
          es: 'Acceso anticipado a nuevas características'
        },
        digitalCertificates: {
          pt: 'Certificados digitais',
          en: 'Digital certificates',
          es: 'Certificados digitales'
        }
      },
      subscribeButton: {
        pt: 'Quero me inscrever',
        en: 'I want to subscribe',
        es: 'Quiero suscribirme'
      },
      processing: {
        pt: 'Processando...',
        en: 'Processing...',
        es: 'Procesando...'
      }
    },
    security: {
      secure: {
        pt: 'Pagamento 100% seguro via Stripe',
        en: '100% secure payment via Stripe',
        es: 'Pago 100% seguro vía Stripe'
      }
    },
    faq: {
      title: {
        pt: 'Perguntas Frequentes',
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes'
      },
      cancel: {
        question: {
          pt: 'Posso cancelar minha assinatura a qualquer momento?',
          en: 'Can I cancel my subscription at any time?',
          es: '¿Puedo cancelar mi suscripción en cualquier momento?'
        },
        answer: {
          pt: 'Sim, você pode cancelar sua assinatura a qualquer momento através do seu painel de controle. O acesso continuará até o final do período contratado.',
          en: 'Yes, you can cancel your subscription at any time through your control panel. Access will continue until the end of the contracted period.',
          es: 'Sí, puedes cancelar tu suscripción en cualquier momento a través de tu panel de control. El acceso continuará hasta el final del período contratado.'
        }
      },
      certificates: {
        question: {
          pt: 'Os certificados são válidos?',
          en: 'Are the certificates valid?',
          es: '¿Son válidos los certificados?'
        },
        answer: {
          pt: 'Sim, nossos certificados são válidos nacionalmente e podem ser utilizados para comprovação de horas complementares e educação continuada.',
          en: 'Yes, our certificates are nationally valid and can be used to prove complementary hours and continuing education.',
          es: 'Sí, nuestros certificados son válidos nacionalmente y pueden ser utilizados para comprobación de horas complementarias y educación continua.'
        }
      },
      difference: {
        question: {
          pt: 'Qual a diferença entre os planos?',
          en: 'What is the difference between the plans?',
          es: '¿Cuál es la diferencia entre los planes?'
        },
        answer: {
          pt: 'O plano trienal oferece melhor custo-benefício e inclui benefícios extras como suporte prioritário, acesso antecipado e certificados digitais.',
          en: 'The triennial plan offers better cost-benefit and includes extra benefits such as priority support, early access and digital certificates.',
          es: 'El plan trienal ofrece mejor costo-beneficio e incluye beneficios extras como soporte prioritario, acceso anticipado y certificados digitales.'
        }
      }
    },
    toast: {
      accountCreated: {
        pt: 'Conta criada! Direcionando para pagamento...',
        en: 'Account created! Redirecting to payment...',
        es: 'Cuenta creada! Redirigiendo al pago...'
      },
      paymentError: {
        pt: 'Erro ao processar pagamento. Tente novamente.',
        en: 'Error processing payment. Please try again.',
        es: 'Error al procesar el pago. Inténtalo de nuevo.'
      }
    }
  },

  // Courses Page
  courses: {
    title: {
      pt: 'Cursos Especializados',
      en: 'Specialized Courses',
      es: 'Cursos Especializados'
    },
    subtitle: {
      pt: 'Aprenda com nossos cursos práticos e interativos, desenvolvidos por especialistas para acelerar sua formação médica',
      en: 'Learn with our practical and interactive courses, developed by specialists to accelerate your medical training',
      es: 'Aprende con nuestros cursos prácticos e interactivos, desarrollados por especialistas para acelerar tu formación médica'
    },
    stats: {
      courses: {
        pt: 'Cursos',
        en: 'Courses',
        es: 'Cursos'
      },
      lessons: {
        pt: 'Aulas',
        en: 'Lessons',
        es: 'Clases'
      },
      students: {
        pt: 'Alunos',
        en: 'Students',
        es: 'Alumnos'
      },
      approval: {
        pt: 'Aprovação',
        en: 'Approval',
        es: 'Aprobación'
      }
    },
    featured: {
      title: {
        pt: 'Curso em Destaque',
        en: 'Featured Course',
        es: 'Curso Destacado'
      }
    },
    courseDetails: {
      modules: {
        pt: 'Módulos',
        en: 'Modules',
        es: 'Módulos'
      },
      lessons: {
        pt: 'Aulas',
        en: 'Lessons',
        es: 'Clases'
      },
      duration: {
        pt: 'Duração',
        en: 'Duration',
        es: 'Duración'
      },
      certificate: {
        pt: 'Certificado',
        en: 'Certificate',
        es: 'Certificado'
      },
      included: {
        pt: 'Incluído',
        en: 'Included',
        es: 'Incluido'
      }
    },
    buttons: {
      startCourse: {
        pt: 'Iniciar Curso',
        en: 'Start Course',
        es: 'Iniciar Curso'
      },
      viewDetails: {
        pt: 'Ver Detalhes',
        en: 'View Details',
        es: 'Ver Detalles'
      }
    },
    allCourses: {
      title: {
        pt: 'Todos os Cursos',
        en: 'All Courses',
        es: 'Todos los Cursos'
      },
      instructor: {
        pt: 'Instrutor',
        en: 'Instructor',
        es: 'Instructor'
      }
    },
    comingSoon: {
      title: {
        pt: 'Em Breve',
        en: 'Coming Soon',
        es: 'Próximamente'
      },
      description: {
        pt: 'Novos cursos especializados estão sendo desenvolvidos.',
        en: 'New specialized courses are being developed.',
        es: 'Se están desarrollando nuevos cursos especializados.'
      },
      button: {
        pt: 'Em Desenvolvimento',
        en: 'In Development',
        es: 'En Desarrollo'
      }
    },
    levels: {
      beginner: {
        pt: 'Iniciante',
        en: 'Beginner',
        es: 'Principiante'
      },
      intermediate: {
        pt: 'Intermediário',
        en: 'Intermediate',
        es: 'Intermedio'
      },
      advanced: {
        pt: 'Avançado',
        en: 'Advanced',
        es: 'Avanzado'
      }
    },
    expandAll: {
      pt: 'Expandir Tudo',
      en: 'Expand All',
      es: 'Expandir Todo'
    },
    collapseAll: {
      pt: 'Recolher Tudo',
      en: 'Collapse All',
      es: 'Contraer Todo'
    }
  },

  // Quiz Page
  quiz: {
    title: {
      pt: 'Quiz Interativo',
      en: 'Interactive Quiz',
      es: 'Quiz Interactivo'
    },
    subtitle: {
      pt: 'Teste seus conhecimentos médicos com nossos quizzes especializados',
      en: 'Test your medical knowledge with our specialized quizzes',
      es: 'Prueba tus conocimientos médicos con nuestros cuestionarios especializados'
    },
    backToQuizzes: {
      pt: '← Voltar aos Quizzes',
      en: '← Back to Quizzes',
      es: '← Volver a los Cuestionarios'
    },
    myResults: {
      pt: 'Meus Resultados',
      en: 'My Results',
      es: 'Mis Resultados'
    },
    stats: {
      available: {
        pt: 'Quizzes Disponíveis',
        en: 'Available Quizzes',
        es: 'Cuestionarios Disponibles'
      },
      completed: {
        pt: 'Quizzes Completados',
        en: 'Quizzes Completed',
        es: 'Cuestionarios Completados'
      },
      averageScore: {
        pt: 'Pontuação Média',
        en: 'Average Score',
        es: 'Puntuación Promedio'
      }
    },
    difficulty: {
      easy: {
        pt: 'Fácil',
        en: 'Easy',
        es: 'Fácil'
      },
      medium: {
        pt: 'Médio',
        en: 'Medium',
        es: 'Medio'
      },
      hard: {
        pt: 'Difícil',
        en: 'Hard',
        es: 'Difícil'
      }
    },
    details: {
      questions: {
        pt: 'perguntas',
        en: 'questions',
        es: 'preguntas'
      },
      approval: {
        pt: 'aprovação',
        en: 'approval',
        es: 'aprobación'
      },
      points: {
        pt: 'pontos',
        en: 'points',
        es: 'puntos'
      },
      timeLimit: {
        pt: 'min limite',
        en: 'min limit',
        es: 'min límite'
      },
      estimatedTime: {
        pt: 'min',
        en: 'min',
        es: 'min'
      }
    },
    buttons: {
      startQuiz: {
        pt: 'Iniciar Quiz',
        en: 'Start Quiz',
        es: 'Iniciar Quiz'
      }
    },
    recentResults: {
      title: {
        pt: 'Resultados Recentes',
        en: 'Recent Results',
        es: 'Resultados Recientes'
      },
      correct: {
        pt: 'corretas',
        en: 'correct',
        es: 'correctas'
      },
      passed: {
        pt: 'Aprovado',
        en: 'Passed',
        es: 'Aprobado'
      },
      failed: {
        pt: 'Reprovado',
        en: 'Failed',
        es: 'Reprobado'
      }
    }
  },

  // Achievements Page
  achievements: {
    title: {
      pt: 'Conquistas',
      en: 'Achievements',
      es: 'Logros'
    },
    progressStats: {
      pt: 'Conquistas',
      en: 'Achievements',
      es: 'Logros'
    },
    stats: {
      gold: {
        pt: 'Conquistas de Ouro',
        en: 'Gold Achievements',
        es: 'Logros de Oro'
      },
      silver: {
        pt: 'Conquistas de Prata',
        en: 'Silver Achievements',
        es: 'Logros de Plata'
      },
      bronze: {
        pt: 'Conquistas de Bronze',
        en: 'Bronze Achievements',
        es: 'Logros de Bronce'
      },
      totalProgress: {
        pt: 'Progresso Total',
        en: 'Total Progress',
        es: 'Progreso Total'
      }
    },
    categories: {
      learning: {
        title: {
          pt: 'Conquistas de Aprendizado',
          en: 'Learning Achievements',
          es: 'Logros de Aprendizaje'
        }
      },
      quiz: {
        title: {
          pt: 'Conquistas de Quiz',
          en: 'Quiz Achievements',
          es: 'Logros de Quiz'
        }
      }
    },
    labels: {
      progress: {
        pt: 'Progresso',
        en: 'Progress',
        es: 'Progreso'
      }
    },
    learningAchievements: {
      firstStep: {
        title: {
          pt: 'Primeiro Passo',
          en: 'First Step',
          es: 'Primer Paso'
        },
        description: {
          pt: 'Complete seu primeiro curso',
          en: 'Complete your first course',
          es: 'Completa tu primer curso'
        }
      },
      dedicatedStudent: {
        title: {
          pt: 'Estudante Dedicado',
          en: 'Dedicated Student',
          es: 'Estudiante Dedicado'
        },
        description: {
          pt: 'Complete 5 cursos',
          en: 'Complete 5 courses',
          es: 'Completa 5 cursos'
        }
      },
      knowledgeMaster: {
        title: {
          pt: 'Mestre do Conhecimento',
          en: 'Knowledge Master',
          es: 'Maestro del Conocimiento'
        },
        description: {
          pt: 'Complete 20 cursos',
          en: 'Complete 20 courses',
          es: 'Completa 20 cursos'
        }
      }
    },
    quizAchievements: {
      firstVictory: {
        title: {
          pt: 'Primeira Vitória',
          en: 'First Victory',
          es: 'Primera Victoria'
        },
        description: {
          pt: 'Acerte 100% em um quiz',
          en: 'Score 100% on a quiz',
          es: 'Obtén 100% en un cuestionario'
        }
      },
      perfectSequence: {
        title: {
          pt: 'Sequência Perfeita',
          en: 'Perfect Sequence',
          es: 'Secuencia Perfecta'
        },
        description: {
          pt: 'Acerte 5 quizzes seguidos',
          en: 'Score perfectly on 5 consecutive quizzes',
          es: 'Obtén puntuación perfecta en 5 cuestionarios seguidos'
        }
      },
      quizMaster: {
        title: {
          pt: 'Mestre dos Quizzes',
          en: 'Quiz Master',
          es: 'Maestro de Cuestionarios'
        },
        description: {
          pt: 'Complete 50 quizzes',
          en: 'Complete 50 quizzes',
          es: 'Completa 50 cuestionarios'
        }
      }
    }
  },

  // Game Page
  game: {
    title: {
      pt: 'Jogos Educativos',
      en: 'Educational Games',
      es: 'Juegos Educativos'
    },
    subtitle: {
      pt: 'Aprenda medicina de forma interativa e divertida',
      en: 'Learn medicine in an interactive and fun way',
      es: 'Aprende medicina de forma interactiva y divertida'
    },
    myResults: {
      pt: 'Meus Resultados',
      en: 'My Results',
      es: 'Mis Resultados'
    },
    backToGames: {
      pt: '← Voltar aos Jogos',
      en: '← Back to Games',
      es: '← Volver a los Juegos'
    },
    imageAnalysis: {
      title: {
        pt: 'Análise de Imagem Médica',
        en: 'Medical Image Analysis',
        es: 'Análisis de Imagen Médica'
      },
      subtitle: {
        pt: 'Identifique os achados patológicos na imagem',
        en: 'Identify pathological findings in the image',
        es: 'Identifica los hallazgos patológicos en la imagen'
      },
      description: {
        pt: 'Desenvolva suas habilidades diagnósticas identificando patologias em exames de imagem. Clique nas áreas suspeitas para pontuar e aprender sobre cada achado.',
        en: 'Develop your diagnostic skills by identifying pathologies in imaging exams. Click on suspicious areas to score and learn about each finding.',
        es: 'Desarrolla tus habilidades diagnósticas identificando patologías en exámenes de imagen. Haz clic en las áreas sospechosas para puntuar y aprender sobre cada hallazgo.'
      }
    },
    stats: {
      availableImages: {
        pt: 'Imagens Disponíveis',
        en: 'Available Images',
        es: 'Imágenes Disponibles'
      },
      completedGames: {
        pt: 'Jogos Completados',
        en: 'Completed Games',
        es: 'Juegos Completados'
      },
      averageScore: {
        pt: 'Pontuação Média',
        en: 'Average Score',
        es: 'Puntuación Promedio'
      }
    },
    modes: {
      random: {
        title: {
          pt: 'Jogo Aleatório',
          en: 'Random Game',
          es: 'Juego Aleatorio'
        },
        description: {
          pt: 'Qualquer categoria',
          en: 'Any category',
          es: 'Cualquier categoría'
        }
      },
      easy: {
        title: {
          pt: 'Nível Fácil',
          en: 'Easy Level',
          es: 'Nivel Fácil'
        },
        description: {
          pt: 'Para iniciantes',
          en: 'For beginners',
          es: 'Para principiantes'
        }
      },
      hard: {
        title: {
          pt: 'Nível Difícil',
          en: 'Hard Level',
          es: 'Nivel Difícil'
        },
        description: {
          pt: 'Para especialistas',
          en: 'For specialists',
          es: 'Para especialistas'
        }
      }
    },
    categories: {
      title: {
        pt: 'Jogar por Categoria',
        en: 'Play by Category',
        es: 'Jugar por Categoría'
      },
      ecg: {
        pt: 'ECG',
        en: 'ECG',
        es: 'ECG'
      },
      xray: {
        pt: 'Raio-X',
        en: 'X-Ray',
        es: 'Rayos-X'
      },
      ct: {
        pt: 'Tomografia',
        en: 'Tomography',
        es: 'Tomografía'
      },
      mri: {
        pt: 'Ressonância',
        en: 'MRI',
        es: 'Resonancia'
      },
      pathology: {
        pt: 'Patologia',
        en: 'Pathology',
        es: 'Patología'
      },
      dermatology: {
        pt: 'Dermatologia',
        en: 'Dermatology',
        es: 'Dermatología'
      },
      images: {
        pt: 'imagens',
        en: 'images',
        es: 'imágenes'
      }
    },
    otherGames: {
      quickDiagnosis: {
        title: {
          pt: 'Diagnóstico Rápido',
          en: 'Quick Diagnosis',
          es: 'Diagnóstico Rápido'
        },
        description: {
          pt: 'Teste seus conhecimentos de diagnóstico diferencial',
          en: 'Test your differential diagnosis knowledge',
          es: 'Prueba tus conocimientos de diagnóstico diferencial'
        }
      },
      virtualAnatomy: {
        title: {
          pt: 'Anatomia Virtual',
          en: 'Virtual Anatomy',
          es: 'Anatomía Virtual'
        },
        description: {
          pt: 'Explore o corpo humano em 3D',
          en: 'Explore the human body in 3D',
          es: 'Explora el cuerpo humano en 3D'
        }
      },
      emergencySimulator: {
        title: {
          pt: 'Simulador de Emergência',
          en: 'Emergency Simulator',
          es: 'Simulador de Emergencias'
        },
        description: {
          pt: 'Tome decisões em situações críticas',
          en: 'Make decisions in critical situations',
          es: 'Toma decisiones en situaciones críticas'
        }
      },
      medicationQuiz: {
        title: {
          pt: 'Quiz de Medicamentos',
          en: 'Medication Quiz',
          es: 'Quiz de Medicamentos'
        },
        description: {
          pt: 'Teste seus conhecimentos farmacológicos',
          en: 'Test your pharmacological knowledge',
          es: 'Prueba tus conocimientos farmacológicos'
        }
      },
      clinicalCases: {
        title: {
          pt: 'Casos Clínicos',
          en: 'Clinical Cases',
          es: 'Casos Clínicos'
        },
        description: {
          pt: 'Resolva casos médicos complexos',
          en: 'Solve complex medical cases',
          es: 'Resuelve casos médicos complejos'
        }
      }
    },
    levels: {
      basic: {
        pt: 'Básico',
        en: 'Basic',
        es: 'Básico'
      },
      intermediate: {
        pt: 'Intermediário',
        en: 'Intermediate',
        es: 'Intermedio'
      },
      advanced: {
        pt: 'Avançado',
        en: 'Advanced',
        es: 'Avanzado'
      }
    },
    comingSoon: {
      pt: 'Em Breve',
      en: 'Coming Soon',
      es: 'Próximamente'
    },
    inDevelopment: {
      pt: 'Em Desenvolvimento',
      en: 'In Development',
      es: 'En Desarrollo'
    },
    recentResults: {
      title: {
        pt: 'Resultados Recentes',
        en: 'Recent Results',
        es: 'Resultados Recientes'
      },
      findings: {
        pt: 'achados',
        en: 'findings',
        es: 'hallazgos'
      },
      points: {
        pt: 'pontos',
        en: 'points',
        es: 'puntos'
      },
      image: {
        pt: 'Imagem',
        en: 'Image',
        es: 'Imagen'
      }
    }
  },

  // Upload Page
  upload: {
    title: {
      pt: 'Gerenciamento de Arquivos',
      en: 'File Management',
      es: 'Gestión de Archivos'
    },
    subtitle: {
      pt: 'Upload e organização de conteúdo educativo',
      en: 'Upload and organization of educational content',
      es: 'Carga y organización de contenido educativo'
    },
    settings: {
      pt: 'Configurações',
      en: 'Settings',
      es: 'Configuraciones'
    },
    stats: {
      totalFiles: {
        pt: 'Arquivos Totais',
        en: 'Total Files',
        es: 'Archivos Totales'
      },
      usedSpace: {
        pt: 'Espaço Usado',
        en: 'Used Space',
        es: 'Espacio Utilizado'
      },
      videos: {
        pt: 'Vídeos',
        en: 'Videos',
        es: 'Videos'
      },
      differentTypes: {
        pt: 'Tipos Diferentes',
        en: 'Different Types',
        es: 'Tipos Diferentes'
      }
    },
    uploadTabs: {
      title: {
        pt: 'Upload de Arquivos',
        en: 'File Upload',
        es: 'Carga de Archivos'
      },
      video: {
        name: {
          pt: 'Vídeos',
          en: 'Videos',
          es: 'Videos'
        },
        description: {
          pt: 'Upload de vídeos para aulas e demonstrações',
          en: 'Upload videos for classes and demonstrations',
          es: 'Cargar videos para clases y demostraciones'
        }
      },
      pdf: {
        name: {
          pt: 'PDFs',
          en: 'PDFs',
          es: 'PDFs'
        },
        description: {
          pt: 'Documentos, apostilas e materiais de estudo',
          en: 'Documents, handouts and study materials',
          es: 'Documentos, apuntes y materiales de estudio'
        }
      },
      image: {
        name: {
          pt: 'Imagens',
          en: 'Images',
          es: 'Imágenes'
        },
        description: {
          pt: 'Imagens médicas e ilustrações educativas',
          en: 'Medical images and educational illustrations',
          es: 'Imágenes médicas e ilustraciones educativas'
        }
      },
      audio: {
        name: {
          pt: 'Áudios',
          en: 'Audio',
          es: 'Audio'
        },
        description: {
          pt: 'Podcasts, gravações e áudios educativos',
          en: 'Podcasts, recordings and educational audios',
          es: 'Podcasts, grabaciones y audios educativos'
        }
      },
      document: {
        name: {
          pt: 'Documentos',
          en: 'Documents',
          es: 'Documentos'
        },
        description: {
          pt: 'Outros tipos de documentos e arquivos',
          en: 'Other types of documents and files',
          es: 'Otros tipos de documentos y archivos'
        }
      }
    },
    fileManager: {
      title: {
        pt: 'Arquivos Carregados',
        en: 'Uploaded Files',
        es: 'Archivos Cargados'
      }
    },
    courseIntegration: {
      title: {
        pt: 'Integração com Cursos',
        en: 'Course Integration',
        es: 'Integración con Cursos'
      },
      description: {
        pt: 'Os arquivos podem ser facilmente integrados aos módulos de curso. Selecione um arquivo para associá-lo a uma aula específica.',
        en: 'Files can be easily integrated into course modules. Select a file to associate it with a specific lesson.',
        es: 'Los archivos se pueden integrar fácilmente en los módulos del curso. Selecciona un archivo para asociarlo con una lección específica.'
      },
      howToUse: {
        title: {
          pt: 'Como Usar:',
          en: 'How to Use:',
          es: 'Cómo Usar:'
        },
        steps: {
          upload: {
            pt: 'Faça upload dos seus arquivos educativos',
            en: 'Upload your educational files',
            es: 'Sube tus archivos educativos'
          },
          organize: {
            pt: 'Organize por categoria (vídeo, PDF, imagem, etc.)',
            en: 'Organize by category (video, PDF, image, etc.)',
            es: 'Organiza por categoría (video, PDF, imagen, etc.)'
          },
          associate: {
            pt: 'Associe aos módulos e aulas dos cursos',
            en: 'Associate with course modules and lessons',
            es: 'Asocia con módulos y lecciones del curso'
          },
          manage: {
            pt: 'Gerencie versões e atualizações facilmente',
            en: 'Easily manage versions and updates',
            es: 'Gestiona versiones y actualizaciones fácilmente'
          }
        }
      },
      supportedTypes: {
        title: {
          pt: 'Tipos Suportados:',
          en: 'Supported Types:',
          es: 'Tipos Soportados:'
        }
      },
      buttons: {
        associateToCourse: {
          pt: 'Associar ao Curso',
          en: 'Associate to Course',
          es: 'Asociar al Curso'
        },
        viewIntegrations: {
          pt: 'Ver Integrações',
          en: 'View Integrations',
          es: 'Ver Integraciones'
        }
      }
    }
  }
};

export function getTranslation(key: string, language: Language): string {
  const keys = key.split('.');
  let value: any = translations;

  for (const k of keys) {
    value = value?.[k];
  }

  if (value && typeof value === 'object' && value[language]) {
    return value[language];
  }

  return key; // Return key as fallback
}