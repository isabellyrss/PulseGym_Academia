export type UserRole = 'student' | 'instructor';

export type PlanStatus = 'active' | 'pending' | 'overdue' | 'cancelled';

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  billingPeriod: 'mensal' | 'trimestral' | 'anual';
  features: string[];
  popular?: boolean;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  cpf: string;
  code: string; // QR / Pin code e.g. "849201"
  planId: string;
  planName: string;
  planStatus: PlanStatus;
  dueDate: string; // ISO string e.g. "2026-08-10"
  monthlyFee: number;
  checkinsThisMonth: number;
  streakDays: number;
  lastCheckIn?: string;
  goal: string;
  joinedDate: string;
  instructorName: string;
  password?: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: 'Peito' | 'Costas' | 'Pernas' | 'Ombros' | 'Braços' | 'Core' | 'Cardio';
  sets: number;
  reps: string; // e.g. "10-12" or "15"
  restSeconds: number;
  weightKg: number;
  notes?: string;
  imageUrl?: string;
}

export interface WorkoutRoutine {
  id: string;
  title: string; // e.g., "Treino A - Peito e Tríceps"
  letter: 'A' | 'B' | 'C' | 'D' | 'E';
  targetMuscle: string;
  durationMinutes: number;
  exercises: Exercise[];
  assignedStudentId?: string;
}

export interface ExerciseLog {
  id: string;
  exerciseId: string;
  exerciseName: string;
  date: string;
  setsCompleted: { setNumber: number; reps: number; weightKg: number }[];
  notes?: string;
}

export interface WorkoutSessionLog {
  id: string;
  studentId: string;
  routineId: string;
  routineTitle: string;
  date: string;
  durationSeconds: number;
  exercisesLogged: ExerciseLog[];
}

export interface CheckInRecord {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  timestamp: string; // e.g. "2026-08-04 07:15"
  gate: 'Catraca Principal' | 'Entrada VIP' | 'Sala Cross';
  status: 'approved' | 'rejected' | 'warning';
  reason?: string;
}

export interface PaymentNotification {
  id: string;
  studentId: string;
  studentName: string;
  studentPhone: string;
  type: 'due_soon' | 'overdue' | 'renewal_success' | 'plan_changed';
  title: string;
  message: string;
  amount: number;
  dueDate: string;
  sentAt: string;
  channel: 'whatsapp' | 'push' | 'email';
  read: boolean;
  status: 'sent' | 'pending' | 'failed';
}

export interface ShopProduct {
  id: string;
  name: string;
  category: 'Vestuário' | 'Acessórios' | 'Suplementos' | 'Equipamentos';
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  sizes?: string[]; // e.g. ["P", "M", "G", "GG"]
  flavors?: string[]; // e.g. ["Chocolate", "Baunilha", "Morango"]
  inStock: number;
  rating: number;
  badge?: string; // e.g. "Mais Vendido", "Novo", "Edição Limitada"
}

export interface CartItem {
  product: ShopProduct;
  quantity: number;
  selectedSize?: string;
  selectedFlavor?: string;
}

export interface Order {
  id: string;
  studentId: string;
  studentName: string;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: 'pix' | 'credit_card' | 'gym_invoice';
  status: 'completed' | 'pending' | 'shipped';
  createdAt: string;
}

export interface DailyFrequencyData {
  day: string; // e.g., "Seg", "Ter", ...
  checkins: number;
  peakHour: string;
}

export interface HourlyAccessData {
  hour: string; // e.g., "06:00"
  occupancy: number; // percentage or total count
}

export interface RevenueData {
  month: string;
  mensalidades: number;
  loja: number;
}
