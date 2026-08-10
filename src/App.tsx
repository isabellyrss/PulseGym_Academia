/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { WorkoutView } from './components/WorkoutView';
import { CheckInView } from './components/CheckInView';
import { NotificationsView } from './components/NotificationsView';
import { MetricsView } from './components/MetricsView';
import { ShopView } from './components/ShopView';
import { StudentAuthModal } from './components/StudentAuthModal';
import { AuthScreen } from './components/AuthScreen';

import { 
  UserRole, 
  Student, 
  WorkoutRoutine, 
  CheckInRecord, 
  PaymentNotification, 
  ShopProduct, 
  CartItem, 
  Order, 
  WorkoutSessionLog 
} from './types';

import { 
  INITIAL_STUDENTS, 
  INITIAL_PLANS, 
  INITIAL_ROUTINES, 
  INITIAL_CHECKINS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_PRODUCTS,
  DAILY_FREQUENCY_DATA,
  HOURLY_ACCESS_DATA,
  REVENUE_DATA,
  INITIAL_RECENT_LOGS
} from './data/mockData';

import { Dumbbell, MapPin, Clock, Phone, ShieldCheck, Flame, Heart, LogIn } from 'lucide-react';

// Default Empty Fallback Student when unauthenticated
const EMPTY_STUDENT: Student = {
  id: '',
  name: 'Visitante (Não Autenticado)',
  email: 'visitante@pulsegym.com',
  phone: '(11) 90000-0000',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  cpf: '000.000.000-00',
  code: '000000',
  planId: 'plan_trimestral',
  planName: 'Sem Plano Conectado',
  planStatus: 'active',
  dueDate: 'N/A',
  monthlyFee: 0,
  checkinsThisMonth: 0,
  streakDays: 0,
  goal: 'Cadastre-se para Iniciar',
  joinedDate: new Date().toISOString().split('T')[0],
  instructorName: 'Instrutor Carlos'
};

export default function App() {
  // Role & View Navigation State
  const [role, setRole] = useState<UserRole>('student');
  const [activeTab, setActiveTab] = useState<string>('workout');

  // Student Auth State - Defaults to FALSE (Unauthenticated / Zerado)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const saved = localStorage.getItem('pulse_is_authenticated');
    return saved ? JSON.parse(saved) : false;
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  // Core Data States - Default to empty [] if nothing in localStorage
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('pulse_students');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentStudentId, setCurrentStudentId] = useState<string>(() => {
    return localStorage.getItem('pulse_current_student_id') || '';
  });

  const [routines, setRoutines] = useState<WorkoutRoutine[]>(() => {
    const saved = localStorage.getItem('pulse_routines');
    return saved ? JSON.parse(saved) : [];
  });

  const [checkInHistory, setCheckInHistory] = useState<CheckInRecord[]>(() => {
    const saved = localStorage.getItem('pulse_checkins');
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<PaymentNotification[]>(() => {
    const saved = localStorage.getItem('pulse_notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const [products, setProducts] = useState<ShopProduct[]>(() => {
    const saved = localStorage.getItem('pulse_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('pulse_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [sessionLogs, setSessionLogs] = useState<WorkoutSessionLog[]>(() => {
    const saved = localStorage.getItem('pulse_workout_logs');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('pulse_is_authenticated', JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('pulse_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('pulse_current_student_id', currentStudentId);
  }, [currentStudentId]);

  useEffect(() => {
    localStorage.setItem('pulse_routines', JSON.stringify(routines));
  }, [routines]);

  useEffect(() => {
    localStorage.setItem('pulse_checkins', JSON.stringify(checkInHistory));
  }, [checkInHistory]);

  useEffect(() => {
    localStorage.setItem('pulse_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('pulse_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('pulse_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('pulse_workout_logs', JSON.stringify(sessionLogs));
  }, [sessionLogs]);

  const currentStudent = students.find(s => s.id === currentStudentId) || (students[0] ? students[0] : EMPTY_STUDENT);

  // Student Auth Handlers
  const handleLoginStudent = (studentId: string) => {
    setCurrentStudentId(studentId);
    setIsAuthenticated(true);
  };

  const handleRegisterStudent = (studentData: {
    name: string;
    email: string;
    phone: string;
    cpf: string;
    goal: string;
    planId: string;
    password?: string;
    instructorName?: string;
  }) => {
    const selectedPlan = INITIAL_PLANS.find(p => p.id === studentData.planId) || INITIAL_PLANS[0];
    const newId = `std_${Date.now()}`;
    const pinCode = Math.floor(100000 + Math.random() * 900000).toString();
    const todayIso = new Date().toISOString().split('T')[0];
    
    const nextMonth = new Date();
    nextMonth.setDate(nextMonth.getDate() + 30);
    const dueIso = nextMonth.toISOString().split('T')[0];

    const newStudent: Student = {
      id: newId,
      name: studentData.name,
      email: studentData.email,
      phone: studentData.phone || '(11) 98888-7777',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      cpf: studentData.cpf,
      code: pinCode,
      planId: selectedPlan.id,
      planName: selectedPlan.name,
      planStatus: 'active',
      dueDate: dueIso,
      monthlyFee: selectedPlan.price,
      checkinsThisMonth: 0,
      streakDays: 0,
      goal: studentData.goal,
      joinedDate: todayIso,
      instructorName: studentData.instructorName || 'Instrutora Camila Rocha'
    };

    // Generate custom workout routines based on student's specific goal!
    const isHypertrophy = studentData.goal.toLowerCase().includes('hipertrofia') || studentData.goal.toLowerCase().includes('massa');
    const isWeightLoss = studentData.goal.toLowerCase().includes('emagrecimento') || studentData.goal.toLowerCase().includes('definição');

    const generatedRoutines: WorkoutRoutine[] = [
      {
        id: `rout_${Date.now()}_a`,
        assignedStudentId: newId,
        title: isHypertrophy 
          ? 'Treino A - Peitoral, Ombro & Tríceps (Hipertrofia)' 
          : isWeightLoss 
          ? 'Treino A - Fullbody Metabólico & Cardio HIIT' 
          : 'Treino A - Força Geral e Membros Superiores',
        letter: 'A',
        targetMuscle: isHypertrophy ? 'Peitoral, Ombros & Tríceps' : 'Corpo Todo & Cardio',
        durationMinutes: 50,
        exercises: [
          {
            id: `ex_${Date.now()}_1`,
            name: isHypertrophy ? 'Supino Reto com Barra' : 'Agachamento Goblet com Halter',
            category: isHypertrophy ? 'Peito' : 'Pernas',
            sets: 4,
            reps: '10-12',
            weightKg: isHypertrophy ? 20 : 12,
            restSeconds: 60,
            notes: 'Mantenha cadência controlada na descida.'
          },
          {
            id: `ex_${Date.now()}_2`,
            name: 'Desenvolvimento de Ombros',
            category: 'Ombros',
            sets: 3,
            reps: '12',
            weightKg: 8,
            restSeconds: 45,
            notes: 'Mantenha a postura ereta.'
          },
          {
            id: `ex_${Date.now()}_3`,
            name: 'Tríceps Corda na Polia',
            category: 'Braços',
            sets: 4,
            reps: '15',
            weightKg: 15,
            restSeconds: 45
          }
        ]
      },
      {
        id: `rout_${Date.now()}_b`,
        assignedStudentId: newId,
        title: 'Treino B - Costas, Bíceps e Core',
        letter: 'B',
        targetMuscle: 'Costas & Bíceps',
        durationMinutes: 45,
        exercises: [
          {
            id: `ex_${Date.now()}_4`,
            name: 'Puxada Alta na Polia',
            category: 'Costas',
            sets: 4,
            reps: '12',
            weightKg: 30,
            restSeconds: 60
          },
          {
            id: `ex_${Date.now()}_5`,
            name: 'Rosca Direta Alternada',
            category: 'Braços',
            sets: 3,
            reps: '12',
            weightKg: 8,
            restSeconds: 45
          }
        ]
      }
    ];

    // Welcome notification
    const welcomeNotif: PaymentNotification = {
      id: `notif_${Date.now()}`,
      studentId: newId,
      studentName: studentData.name,
      studentPhone: studentData.phone || '(11) 98888-7777',
      type: 'renewal_success',
      title: '🎉 Matrícula Concluída com Sucesso!',
      message: `Bem-vindo(a) à Pulse Gym, ${studentData.name}! Seu plano ${selectedPlan.name} está ativo. Sua ficha de treino sob medida e o passe digital da catraca foram gerados.`,
      amount: selectedPlan.price,
      dueDate: dueIso,
      read: false,
      sentAt: 'Agora mesmo',
      channel: 'push',
      status: 'sent'
    };

    setStudents(prev => [newStudent, ...prev]);
    setRoutines(prev => [...generatedRoutines, ...prev]);
    setNotifications(prev => [welcomeNotif, ...prev]);
    setCurrentStudentId(newId);
    setIsAuthenticated(true);
  };

  const handleLogoutStudent = () => {
    setIsAuthenticated(false);
    setIsAuthModalOpen(true);
  };

  const handleResetAppData = () => {
    localStorage.removeItem('pulse_is_authenticated');
    localStorage.removeItem('pulse_students');
    localStorage.removeItem('pulse_current_student_id');
    localStorage.removeItem('pulse_routines');
    localStorage.removeItem('pulse_checkins');
    localStorage.removeItem('pulse_notifications');
    localStorage.removeItem('pulse_cart');
    localStorage.removeItem('pulse_workout_logs');

    setStudents([]);
    setRoutines([]);
    setCheckInHistory([]);
    setNotifications([]);
    setSessionLogs([]);
    setCartItems([]);
    setCurrentStudentId('');
    setIsAuthenticated(false);
    setIsAuthModalOpen(true);
  };

  // Handler Actions
  const handlePerformCheckIn = (studentId: string, gateName: 'Catraca Principal' | 'Entrada VIP' | 'Sala Cross' = 'Catraca Principal') => {
    const targetStudent = students.find(s => s.id === studentId);
    if (!targetStudent) return { success: false, message: 'Aluno não encontrado.' };

    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);

    if (targetStudent.planStatus === 'overdue') {
      const newCheckin: CheckInRecord = {
        id: `chk_${Date.now()}`,
        studentId: targetStudent.id,
        studentName: targetStudent.name,
        studentAvatar: targetStudent.avatar,
        timestamp: nowStr,
        gate: gateName,
        status: 'rejected',
        reason: 'Plano Vencido'
      };
      setCheckInHistory(prev => [newCheckin, ...prev]);
      return { 
        success: false, 
        message: `Catraca bloqueada! O plano de ${targetStudent.name} está vencido. Renove pelo PIX para liberar o acesso.` 
      };
    }

    // Success checkin
    const updatedStudents = students.map(s => {
      if (s.id === targetStudent.id) {
        return {
          ...s,
          checkinsThisMonth: s.checkinsThisMonth + 1,
          streakDays: s.streakDays + 1,
          lastCheckIn: nowStr
        };
      }
      return s;
    });

    setStudents(updatedStudents);

    const newCheckin: CheckInRecord = {
      id: `chk_${Date.now()}`,
      studentId: targetStudent.id,
      studentName: targetStudent.name,
      studentAvatar: targetStudent.avatar,
      timestamp: nowStr,
      gate: gateName,
      status: targetStudent.planStatus === 'pending' ? 'warning' : 'approved',
      reason: targetStudent.planStatus === 'pending' ? 'Plano a vencer em breve' : undefined
    };

    setCheckInHistory(prev => [newCheckin, ...prev]);

    return {
      success: true,
      message: `Catraca liberada com sucesso! Bom treino, ${targetStudent.name.split(' ')[0]}!`
    };
  };

  const handlePayPlanPIX = (studentId: string) => {
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);

    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        // Extend due date by 30 days
        const nextDate = new Date();
        nextDate.setDate(nextDate.getDate() + 30);
        const isoNext = nextDate.toISOString().split('T')[0];

        return {
          ...s,
          planStatus: 'active',
          dueDate: isoNext
        };
      }
      return s;
    }));

    // Add notification
    const target = students.find(s => s.id === studentId);
    if (target) {
      const newNotif: PaymentNotification = {
        id: `notif_${Date.now()}`,
        studentId: target.id,
        studentName: target.name,
        studentPhone: target.phone,
        type: 'renewal_success',
        title: 'Pagamento PIX Confirmado',
        message: `A mensalidade de ${target.name} foi quitada com sucesso! Seu acesso às catracas está 100% liberado.`,
        amount: target.monthlyFee,
        dueDate: target.dueDate,
        sentAt: nowStr,
        channel: 'push',
        read: false,
        status: 'sent'
      };
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  const handleSendNotification = (notifData: Omit<PaymentNotification, 'id' | 'sentAt' | 'read' | 'status'>) => {
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const newNotif: PaymentNotification = {
      ...notifData,
      id: `notif_${Date.now()}`,
      sentAt: nowStr,
      read: false,
      status: 'sent'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const handleAddToCart = (product: ShopProduct, size?: string, flavor?: string) => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => 
        item.product.id === product.id && 
        item.selectedSize === size && 
        item.selectedFlavor === flavor
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }

      return [...prev, { product, quantity: 1, selectedSize: size, selectedFlavor: flavor }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems(prev => prev.filter(item => item.product.id !== productId));
    } else {
      setCartItems(prev => prev.map(item => {
        if (item.product.id === productId) {
          return { ...item, quantity };
        }
        return item;
      }));
    }
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleAddNewProduct = (newProduct: ShopProduct) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  const handleCompleteOrder = (order: Order) => {
    // reduce stock
    setProducts(prev => prev.map(p => {
      const orderedItem = order.items.find(i => i.product.id === p.id);
      if (orderedItem) {
        return { ...p, inStock: Math.max(0, p.inStock - orderedItem.quantity) };
      }
      return p;
    }));
  };

  const handleUpdateRoutine = (updatedRoutine: WorkoutRoutine) => {
    setRoutines(prev => prev.map(r => r.id === updatedRoutine.id ? updatedRoutine : r));
  };

  const handleLogWorkoutSession = (session: WorkoutSessionLog) => {
    setSessionLogs(prev => [session, ...prev]);
  };

  if (!isAuthenticated) {
    return (
      <AuthScreen
        students={students}
        plans={INITIAL_PLANS}
        onLogin={handleLoginStudent}
        onRegister={handleRegisterStudent}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 flex flex-col font-sans selection:bg-[#F27D26] selection:text-black">
      
      {/* Top Navigation Header */}
      <Header
        role={role}
        onRoleChange={setRole}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        students={students}
        currentStudent={currentStudent}
        onSelectStudent={(std) => {
          setCurrentStudentId(std.id);
          setIsAuthenticated(true);
        }}
        cartItems={cartItems}
        notifications={notifications}
        onOpenCheckIn={() => setActiveTab('checkin')}
        onOpenCart={() => setActiveTab('shop')}
        onOpenNotifications={() => setActiveTab('notifications')}
        isAuthenticated={isAuthenticated}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onLogout={handleLogoutStudent}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {activeTab === 'workout' && (
          <WorkoutView
            routines={routines}
            currentStudent={currentStudent}
            role={role}
            onUpdateRoutine={handleUpdateRoutine}
            onLogWorkoutSession={handleLogWorkoutSession}
            sessionLogs={sessionLogs.filter(l => l.studentId === currentStudent.id)}
            isAuthenticated={isAuthenticated}
            onOpenAuthModal={() => setIsAuthModalOpen(true)}
            onLogout={handleLogoutStudent}
          />
        )}

        {activeTab === 'checkin' && (
          <CheckInView
            currentStudent={currentStudent}
            checkInHistory={checkInHistory}
            role={role}
            onPerformCheckIn={handlePerformCheckIn}
            onNavigateToPayment={() => setActiveTab('notifications')}
            students={students}
          />
        )}

        {activeTab === 'notifications' && (
          <NotificationsView
            currentStudent={currentStudent}
            notifications={notifications}
            plans={INITIAL_PLANS}
            role={role}
            onPayPlanPIX={handlePayPlanPIX}
            onSendNotification={handleSendNotification}
            students={students}
          />
        )}

        {activeTab === 'metrics' && (
          <MetricsView
            students={students}
            frequencyData={DAILY_FREQUENCY_DATA}
            hourlyData={HOURLY_ACCESS_DATA}
            revenueData={REVENUE_DATA}
            onSelectStudentForMessage={(std) => {
              setCurrentStudentId(std.id);
              setActiveTab('notifications');
            }}
          />
        )}

        {activeTab === 'shop' && (
          <ShopView
            products={products}
            cartItems={cartItems}
            role={role}
            currentStudent={currentStudent}
            onAddToCart={handleAddToCart}
            onUpdateCartQuantity={handleUpdateCartQuantity}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onAddNewProduct={handleAddNewProduct}
            onCompleteOrder={handleCompleteOrder}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] border-t border-[#1F1F1F] mt-12 py-10 text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-white font-black text-lg">
              <div className="w-7 h-7 rounded-lg bg-[#F27D26] text-black flex items-center justify-center font-black">
                P
              </div>
              <span className="italic uppercase">PULSE<span className="text-[#F27D26]">GYM</span></span>
            </div>
            <p className="text-zinc-400 leading-relaxed">
              O sistema definitivo para academias modernas. Controle de catracas em tempo real, fichas de treino personalizadas e loja integrada.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Horários de Funcionamento</h4>
            <ul className="space-y-2 text-zinc-400">
              <li className="flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Segunda a Sexta: 06:00 às 23:00</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Sábados & Domingos: 08:00 às 18:00</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Acesso VIP 24h via QR Code</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Localização & Suporte</h4>
            <ul className="space-y-2 text-zinc-400">
              <li className="flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Av. Paulista, 1500 - São Paulo, SP</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <Phone className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>(11) 3300-8800 • SAC WhatsApp</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Identidade Visual</h4>
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-full bg-[#050505] border border-[#1F1F1F]" title="Deep Canvas #050505"></div>
              <div className="w-6 h-6 rounded-full bg-[#0A0A0A] border border-[#1F1F1F]" title="Dark Card #0A0A0A"></div>
              <div className="w-6 h-6 rounded-full bg-[#F27D26] shadow-md shadow-[#F27D26]/50" title="Pulse Orange #F27D26"></div>
            </div>
            <p className="text-[10px] text-zinc-500 mt-3">
              Design Elegant Dark minimalista e intuitivo nas cores Preta & Laranja.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-[#1F1F1F] flex flex-col sm:flex-row items-center justify-between text-[11px]">
          <p>© 2026 Pulse Gym Systems. Todos os direitos reservados.</p>
          <p className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Desenvolvido com foco na melhor experiência fitness</span>
            <Flame className="w-3.5 h-3.5 text-[#F27D26]" />
          </p>
        </div>
      </footer>

      {/* Student Sign-Up & Login Auth Modal */}
      <StudentAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        students={students}
        plans={INITIAL_PLANS}
        onLogin={handleLoginStudent}
        onRegister={handleRegisterStudent}
      />

    </div>
  );
}
