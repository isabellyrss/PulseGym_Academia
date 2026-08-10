import {
  Student,
  MembershipPlan,
  WorkoutRoutine,
  CheckInRecord,
  PaymentNotification,
  ShopProduct,
  DailyFrequencyData,
  HourlyAccessData,
  RevenueData,
  WorkoutSessionLog
} from '../types';

export const INITIAL_PLANS: MembershipPlan[] = [
  {
    id: 'plan_mensal',
    name: 'Plano Smart Mensal',
    price: 119.90,
    billingPeriod: 'mensal',
    features: ['Acesso ilimitado à musculação', 'Ficha de treino digital', 'Acesso 7 dias por semana', 'Armário individual'],
  },
  {
    id: 'plan_trimestral',
    name: 'Plano Pro Trimestral',
    price: 99.90,
    billingPeriod: 'trimestral',
    features: ['Economia de 15%', 'Acompanhamento com instrutor', 'Acesso a aulas coletivas', '1 convidado por mês', 'Desconto de 10% na Loja'],
    popular: true,
  },
  {
    id: 'plan_black',
    name: 'Plano Black Anual',
    price: 89.90,
    billingPeriod: 'anual',
    features: ['Melhor valor por mês', 'Acesso VIP todas as unidades', 'Avaliação física bioimpedância grátis', 'Cadeira de massagem inclusa', 'Desconto de 15% na Loja', 'Camiseta oficial de brinde'],
  },
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std_1',
    name: 'Lucas Silva',
    email: 'lucas.silva@email.com',
    phone: '(11) 98765-4321',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    cpf: '345.892.108-44',
    code: '849201',
    planId: 'plan_black',
    planName: 'Plano Black Anual',
    planStatus: 'active',
    dueDate: '2026-08-25',
    monthlyFee: 89.90,
    checkinsThisMonth: 18,
    streakDays: 4,
    lastCheckIn: '2026-08-04 06:45',
    goal: 'Ganho de Massa Muscular (Hipertrofia)',
    joinedDate: '2025-01-15',
    instructorName: 'Instrutor Carlos',
  },
  {
    id: 'std_2',
    name: 'Mariana Costa',
    email: 'mariana.costa@email.com',
    phone: '(11) 97123-8899',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    cpf: '412.093.881-12',
    code: '193847',
    planId: 'plan_trimestral',
    planName: 'Plano Pro Trimestral',
    planStatus: 'pending',
    dueDate: '2026-08-06',
    monthlyFee: 99.90,
    checkinsThisMonth: 14,
    streakDays: 2,
    lastCheckIn: '2026-08-03 18:30',
    goal: 'Definição e Condicionamento',
    joinedDate: '2025-03-10',
    instructorName: 'Instrutora Amanda',
  },
  {
    id: 'std_3',
    name: 'Rodrigo Santos',
    email: 'rodrigo.santos@email.com',
    phone: '(11) 96543-2100',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    cpf: '198.456.782-99',
    code: '582910',
    planId: 'plan_mensal',
    planName: 'Plano Smart Mensal',
    planStatus: 'overdue',
    dueDate: '2026-07-28',
    monthlyFee: 119.90,
    checkinsThisMonth: 5,
    streakDays: 0,
    lastCheckIn: '2026-07-27 19:10',
    goal: 'Emagrecimento & Saúde',
    joinedDate: '2024-11-01',
    instructorName: 'Instrutor Carlos',
  },
  {
    id: 'std_4',
    name: 'Beatriz Lima',
    email: 'beatriz.lima@email.com',
    phone: '(11) 95432-1188',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    cpf: '289.112.903-55',
    code: '773129',
    planId: 'plan_black',
    planName: 'Plano Black Anual',
    planStatus: 'active',
    dueDate: '2026-08-18',
    monthlyFee: 89.90,
    checkinsThisMonth: 22,
    streakDays: 6,
    lastCheckIn: '2026-08-04 07:10',
    goal: 'Powerlifting / Força',
    joinedDate: '2024-06-20',
    instructorName: 'Instrutora Amanda',
  },
  {
    id: 'std_5',
    name: 'Gabriel Souza',
    email: 'gabriel.souza@email.com',
    phone: '(11) 94321-7766',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    cpf: '554.331.092-77',
    code: '304958',
    planId: 'plan_trimestral',
    planName: 'Plano Pro Trimestral',
    planStatus: 'active',
    dueDate: '2026-08-30',
    monthlyFee: 99.90,
    checkinsThisMonth: 12,
    streakDays: 3,
    lastCheckIn: '2026-08-03 07:00',
    goal: 'Hipertrofia & Mobilidade',
    joinedDate: '2025-02-14',
    instructorName: 'Instrutor Carlos',
  }
];

export const INITIAL_ROUTINES: WorkoutRoutine[] = [
  {
    id: 'rout_a',
    title: 'Treino A - Peito & Tríceps',
    letter: 'A',
    targetMuscle: 'Peitoral Maior, Tríceps Braquial, Deltoide Anterior',
    durationMinutes: 50,
    exercises: [
      {
        id: 'ex_1',
        name: 'Supino Reto com Barra',
        category: 'Peito',
        sets: 4,
        reps: '8-10',
        restSeconds: 90,
        weightKg: 75,
        notes: 'Manter escápulas retraídas durante toda a execução',
        imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=300&q=80'
      },
      {
        id: 'ex_2',
        name: 'Supino Inclinado com Halteres',
        category: 'Peito',
        sets: 3,
        reps: '10-12',
        restSeconds: 60,
        weightKg: 26,
        notes: 'Foco na porção superior do peitoral',
        imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=300&q=80'
      },
      {
        id: 'ex_3',
        name: 'Crossover na Polia Média',
        category: 'Peito',
        sets: 3,
        reps: '12-15',
        restSeconds: 45,
        weightKg: 20,
        notes: 'Pausa de 1 segundo na contração máxima'
      },
      {
        id: 'ex_4',
        name: 'Tríceps Testa com Barra W',
        category: 'Braços',
        sets: 4,
        reps: '10',
        restSeconds: 60,
        weightKg: 30,
        notes: 'Cotovelos fechados'
      },
      {
        id: 'ex_5',
        name: 'Tríceps Corda na Polia',
        category: 'Braços',
        sets: 3,
        reps: '12-15',
        restSeconds: 45,
        weightKg: 35,
        notes: 'Abrir a corda no final do movimento'
      }
    ]
  },
  {
    id: 'rout_b',
    title: 'Treino B - Costas & Bíceps',
    letter: 'B',
    targetMuscle: 'Dorsal, Trapezio, Bíceps Braquial',
    durationMinutes: 55,
    exercises: [
      {
        id: 'ex_6',
        name: 'Puxada Frontal Aberta na Polia',
        category: 'Costas',
        sets: 4,
        reps: '10-12',
        restSeconds: 60,
        weightKg: 55,
        notes: 'Puxar em direção ao peito alto',
        imageUrl: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=300&q=80'
      },
      {
        id: 'ex_7',
        name: 'Remada Curvada com Barra',
        category: 'Costas',
        sets: 4,
        reps: '8-10',
        restSeconds: 90,
        weightKg: 60,
        notes: 'Coluna alinhada e abdômen contraído'
      },
      {
        id: 'ex_8',
        name: 'Remada Baixa Triângulo',
        category: 'Costas',
        sets: 3,
        reps: '12',
        restSeconds: 60,
        weightKg: 50
      },
      {
        id: 'ex_9',
        name: 'Rosca Direta com Barra W',
        category: 'Braços',
        sets: 4,
        reps: '10',
        restSeconds: 60,
        weightKg: 28,
        notes: 'Sem balançar o tronco'
      },
      {
        id: 'ex_10',
        name: 'Rosca Martelo com Halteres',
        category: 'Braços',
        sets: 3,
        reps: '12',
        restSeconds: 45,
        weightKg: 14,
        notes: 'Trabalho do braquiorradial'
      }
    ]
  },
  {
    id: 'rout_c',
    title: 'Treino C - Pernas Completo',
    letter: 'C',
    targetMuscle: 'Quadríceps, Isquiotibiais, Glúteos & Panturrilhas',
    durationMinutes: 60,
    exercises: [
      {
        id: 'ex_11',
        name: 'Agachamento Livre com Barra',
        category: 'Pernas',
        sets: 4,
        reps: '8-10',
        restSeconds: 120,
        weightKg: 90,
        notes: 'Amplitude profunda com joelhos alinhados',
        imageUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=300&q=80'
      },
      {
        id: 'ex_12',
        name: 'Leg Press 45°',
        category: 'Pernas',
        sets: 4,
        reps: '10-12',
        restSeconds: 90,
        weightKg: 220,
        notes: 'Pés alinhados na largura dos ombros'
      },
      {
        id: 'ex_13',
        name: 'Cadeira Extensora',
        category: 'Pernas',
        sets: 3,
        reps: '12-15',
        restSeconds: 60,
        weightKg: 65,
        notes: 'Pausa no topo'
      },
      {
        id: 'ex_14',
        name: 'Mesa Flexora (Posterior)',
        category: 'Pernas',
        sets: 4,
        reps: '10-12',
        restSeconds: 60,
        weightKg: 45
      },
      {
        id: 'ex_15',
        name: 'Gêmeos em Pé (Panturrilhas)',
        category: 'Pernas',
        sets: 5,
        reps: '15-20',
        restSeconds: 45,
        weightKg: 70
      }
    ]
  },
  {
    id: 'rout_d',
    title: 'Treino D - Ombro & Core',
    letter: 'D',
    targetMuscle: 'Deltoides, Trapézio & Abdômen',
    durationMinutes: 45,
    exercises: [
      {
        id: 'ex_16',
        name: 'Desenvolvimento Militar com Halteres',
        category: 'Ombros',
        sets: 4,
        reps: '8-10',
        restSeconds: 90,
        weightKg: 22
      },
      {
        id: 'ex_17',
        name: 'Elevação Lateral na Polia',
        category: 'Ombros',
        sets: 4,
        reps: '12-15',
        restSeconds: 45,
        weightKg: 10
      },
      {
        id: 'ex_18',
        name: 'Face Pull na Polia Alta',
        category: 'Ombros',
        sets: 3,
        reps: '15',
        restSeconds: 45,
        weightKg: 25
      },
      {
        id: 'ex_19',
        name: 'Abdominal Infra na Barra Fixa',
        category: 'Core',
        sets: 4,
        reps: '15',
        restSeconds: 45,
        weightKg: 0
      },
      {
        id: 'ex_20',
        name: 'Prancha Isométrica',
        category: 'Core',
        sets: 3,
        reps: '60s',
        restSeconds: 45,
        weightKg: 0
      }
    ]
  }
];

export const INITIAL_CHECKINS: CheckInRecord[] = [
  {
    id: 'chk_101',
    studentId: 'std_1',
    studentName: 'Lucas Silva',
    studentAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    timestamp: '2026-08-04 06:45',
    gate: 'Catraca Principal',
    status: 'approved',
  },
  {
    id: 'chk_102',
    studentId: 'std_4',
    studentName: 'Beatriz Lima',
    studentAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    timestamp: '2026-08-04 07:10',
    gate: 'Entrada VIP',
    status: 'approved',
  },
  {
    id: 'chk_103',
    studentId: 'std_2',
    studentName: 'Mariana Costa',
    studentAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    timestamp: '2026-08-03 18:30',
    gate: 'Catraca Principal',
    status: 'warning',
    reason: 'Plano a vencer em 3 dias',
  },
  {
    id: 'chk_104',
    studentId: 'std_3',
    studentName: 'Rodrigo Santos',
    studentAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    timestamp: '2026-07-27 19:10',
    gate: 'Catraca Principal',
    status: 'rejected',
    reason: 'Plano Vencido - Bloqueado',
  },
  {
    id: 'chk_105',
    studentId: 'std_5',
    studentName: 'Gabriel Souza',
    studentAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    timestamp: '2026-08-03 07:00',
    gate: 'Sala Cross',
    status: 'approved',
  }
];

export const INITIAL_NOTIFICATIONS: PaymentNotification[] = [
  {
    id: 'notif_1',
    studentId: 'std_2',
    studentName: 'Mariana Costa',
    studentPhone: '(11) 97123-8899',
    type: 'due_soon',
    title: 'Vencimento Próximo',
    message: 'Olá Mariana! Sua mensalidade do Plano Pro Trimestral (R$ 99,90) vence em 06/08/2026. Evite bloqueios na catraca renovando pelo PIX!',
    amount: 99.90,
    dueDate: '2026-08-06',
    sentAt: '2026-08-03 09:00',
    channel: 'whatsapp',
    read: false,
    status: 'sent'
  },
  {
    id: 'notif_2',
    studentId: 'std_3',
    studentName: 'Rodrigo Santos',
    studentPhone: '(11) 96543-2100',
    type: 'overdue',
    title: 'Plano Vencido',
    message: 'Atenção Rodrigo! Seu plano mensal (R$ 119,90) venceu em 28/07/2026. Seu acesso à catraca está temporariamente suspenso. Pague via PIX para liberar instantaneamente!',
    amount: 119.90,
    dueDate: '2026-07-28',
    sentAt: '2026-07-29 08:30',
    channel: 'whatsapp',
    read: false,
    status: 'sent'
  },
  {
    id: 'notif_3',
    studentId: 'std_1',
    studentName: 'Lucas Silva',
    studentPhone: '(11) 98765-4321',
    type: 'renewal_success',
    title: 'Pagamento Confirmado',
    message: 'Obrigado Lucas! Seu pagamento de R$ 89,90 do Plano Black Anual foi recebido com sucesso. Bom treino!',
    amount: 89.90,
    dueDate: '2026-08-25',
    sentAt: '2026-07-25 14:20',
    channel: 'push',
    read: true,
    status: 'sent'
  }
];

export const INITIAL_PRODUCTS: ShopProduct[] = [
  {
    id: 'prod_1',
    name: 'Camiseta DryFit Black Pulse',
    category: 'Vestuário',
    price: 79.90,
    originalPrice: 99.90,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80',
    description: 'Tecido ultra respirável com tecnologia anti-odor e estampa reflexiva Pulse Gym em laranja neon.',
    sizes: ['P', 'M', 'G', 'GG'],
    inStock: 35,
    rating: 4.9,
    badge: 'Mais Vendido'
  },
  {
    id: 'prod_2',
    name: 'Garrafa Térmica 1L Matte Orange',
    category: 'Acessórios',
    price: 69.90,
    originalPrice: 85.00,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
    description: 'Aço inoxidável 18/8, mantém a água gelada por até 24h. Tampa à prova de vazamento com alça rápida.',
    inStock: 22,
    rating: 5.0,
    badge: 'Destaque'
  },
  {
    id: 'prod_3',
    name: 'Whey Protein Isolate 900g (Laranja & Baunilha)',
    category: 'Suplementos',
    price: 169.90,
    originalPrice: 199.90,
    image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=600&q=80',
    description: '27g de proteína isolada por dose, 6.2g de BCAA, absorção ultra rápida. Baixo carboidrato.',
    flavors: ['Laranja Tropical', 'Baunilha Cream', 'Chocolate Belga'],
    inStock: 18,
    rating: 4.8,
    badge: 'Top Qualidade'
  },
  {
    id: 'prod_4',
    name: 'Coqueteleira Inox Pulse 750ml',
    category: 'Acessórios',
    price: 49.90,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80',
    description: 'Coqueteleira com mola misturadora em inox 316. Marcador de ml gravado a laser.',
    inStock: 40,
    rating: 4.7
  },
  {
    id: 'prod_5',
    name: 'Strap Profissional de Couro / Neoprene',
    category: 'Acessórios',
    price: 39.90,
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
    description: 'Strap para levantamento de peso. Protege os pulsos e garante pegada firme em cargas elevadas.',
    inStock: 15,
    rating: 4.9
  },
  {
    id: 'prod_6',
    name: 'Regata Cavada Pro-Muscle Black',
    category: 'Vestuário',
    price: 59.90,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80',
    description: 'Corte cavado para máxima amplitude de movimento durante treinos de membros superiores.',
    sizes: ['P', 'M', 'G', 'GG'],
    inStock: 28,
    rating: 4.6
  },
  {
    id: 'prod_7',
    name: 'Creatina Creapure 300g (100% Pura)',
    category: 'Suplementos',
    price: 119.90,
    originalPrice: 139.90,
    image: 'https://images.unsplash.com/photo-1593095940071-007774407b71?auto=format&fit=crop&w=600&q=80',
    description: 'Aumento direto de força explosiva e volume muscular. Selo oficial Creapure®.',
    inStock: 25,
    rating: 5.0,
    badge: 'Recomendado'
  },
  {
    id: 'prod_8',
    name: 'Toalha de Treino Microfibra Secagem Rápida',
    category: 'Acessórios',
    price: 29.90,
    image: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=600&q=80',
    description: 'Compacta, absorve 5x mais água que a algodão e possui presilha para prender aos aparelhos.',
    inStock: 50,
    rating: 4.8
  }
];

export const DAILY_FREQUENCY_DATA: DailyFrequencyData[] = [
  { day: 'Segunda', checkins: 342, peakHour: '19:00' },
  { day: 'Terça', checkins: 310, peakHour: '18:30' },
  { day: 'Quarta', checkins: 328, peakHour: '19:00' },
  { day: 'Quinta', checkins: 295, peakHour: '18:00' },
  { day: 'Sexta', checkins: 270, peakHour: '17:30' },
  { day: 'Sábado', checkins: 165, peakHour: '10:00' },
  { day: 'Domingo', checkins: 92, peakHour: '10:30' },
];

export const HOURLY_ACCESS_DATA: HourlyAccessData[] = [
  { hour: '06:00', occupancy: 68 },
  { hour: '07:00', occupancy: 92 },
  { hour: '08:00', occupancy: 75 },
  { hour: '09:00', occupancy: 50 },
  { hour: '10:00', occupancy: 42 },
  { hour: '11:00', occupancy: 35 },
  { hour: '12:00', occupancy: 60 },
  { hour: '14:00', occupancy: 30 },
  { hour: '16:00', occupancy: 55 },
  { hour: '17:00', occupancy: 85 },
  { hour: '18:00', occupancy: 98 },
  { hour: '19:00', occupancy: 100 },
  { hour: '20:00', occupancy: 82 },
  { hour: '21:00', occupancy: 52 },
];

export const REVENUE_DATA: RevenueData[] = [
  { month: 'Mar', mensalidades: 42500, loja: 8400 },
  { month: 'Abr', mensalidades: 45200, loja: 9800 },
  { month: 'Mai', mensalidades: 48900, loja: 11200 },
  { month: 'Jun', mensalidades: 51000, loja: 12500 },
  { month: 'Jul', mensalidades: 53800, loja: 14100 },
  { month: 'Ago', mensalidades: 56900, loja: 16200 },
];

export const INITIAL_RECENT_LOGS: WorkoutSessionLog[] = [
  {
    id: 'log_1',
    studentId: 'std_1',
    routineId: 'rout_a',
    routineTitle: 'Treino A - Peito & Tríceps',
    date: '2026-08-04',
    durationSeconds: 2820, // 47 min
    exercisesLogged: [
      {
        id: 'elog_1',
        exerciseId: 'ex_1',
        exerciseName: 'Supino Reto com Barra',
        date: '2026-08-04',
        setsCompleted: [
          { setNumber: 1, reps: 10, weightKg: 70 },
          { setNumber: 2, reps: 10, weightKg: 75 },
          { setNumber: 3, reps: 8, weightKg: 75 },
          { setNumber: 4, reps: 8, weightKg: 75 },
        ]
      }
    ]
  }
];
