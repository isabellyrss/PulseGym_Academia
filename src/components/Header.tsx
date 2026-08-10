import React, { useState } from 'react';
import { 
  Dumbbell, 
  QrCode, 
  ShoppingBag, 
  Bell, 
  User, 
  ShieldCheck, 
  Flame, 
  Sparkles,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  LogIn,
  LogOut,
  UserPlus
} from 'lucide-react';
import { UserRole, Student, PaymentNotification, CartItem } from '../types';

interface HeaderProps {
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  students: Student[];
  currentStudent: Student;
  onSelectStudent: (student: Student) => void;
  cartItems: CartItem[];
  notifications: PaymentNotification[];
  onOpenCheckIn: () => void;
  onOpenCart: () => void;
  onOpenNotifications: () => void;
  isAuthenticated: boolean;
  onOpenAuthModal: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  role,
  onRoleChange,
  activeTab,
  onTabChange,
  students,
  currentStudent,
  onSelectStudent,
  cartItems,
  notifications,
  onOpenCheckIn,
  onOpenCart,
  onOpenNotifications,
  isAuthenticated,
  onOpenAuthModal,
  onLogout
}) => {
  const [showStudentDropdown, setShowStudentDropdown] = useState(false);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#1F1F1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Gym Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onTabChange('workout')}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-[#F27D26] text-black font-black text-xl shadow-lg shadow-[#F27D26]/20">
              <Dumbbell className="w-5 h-5 text-black transform -rotate-12" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F27D26] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#F27D26]"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-black tracking-tighter text-white uppercase italic">
                  PULSE<span className="text-[#F27D26]">GYM</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-[#F27D26]/20 text-[#F27D26] border border-[#F27D26]/30">
                  PRO
                </span>
              </div>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold hidden sm:block">
                Performance & Controle
              </p>
            </div>
          </div>

          {/* Center Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-[#111111] p-1.5 rounded-2xl border border-[#1F1F1F]">
            <button
              id="nav-tab-workout"
              onClick={() => onTabChange('workout')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'workout'
                  ? 'bg-[#1A1A1A] text-[#F27D26] border border-[#F27D26]/30 shadow-sm'
                  : 'text-zinc-500 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              Ficha de Treino
            </button>

            <button
              id="nav-tab-checkin"
              onClick={() => onTabChange('checkin')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 ${
                activeTab === 'checkin'
                  ? 'bg-[#1A1A1A] text-[#F27D26] border border-[#F27D26]/30 shadow-sm'
                  : 'text-zinc-500 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Check-in</span>
            </button>

            <button
              id="nav-tab-notifications"
              onClick={() => onTabChange('notifications')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 ${
                activeTab === 'notifications'
                  ? 'bg-[#1A1A1A] text-[#F27D26] border border-[#F27D26]/30 shadow-sm'
                  : 'text-zinc-500 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              <span>Pagamentos</span>
              {currentStudent.planStatus === 'overdue' && (
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              )}
            </button>

            <button
              id="nav-tab-metrics"
              onClick={() => onTabChange('metrics')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 ${
                activeTab === 'metrics'
                  ? 'bg-[#1A1A1A] text-[#F27D26] border border-[#F27D26]/30 shadow-sm'
                  : 'text-zinc-500 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              <span>Métricas</span>
            </button>

            <button
              id="nav-tab-shop"
              onClick={() => onTabChange('shop')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 ${
                activeTab === 'shop'
                  ? 'bg-[#1A1A1A] text-[#F27D26] border border-[#F27D26]/30 shadow-sm'
                  : 'text-zinc-500 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Loja</span>
            </button>
          </nav>

          {/* Right Controls & Profile Toggle */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Quick Check-in Button */}
            <button
              id="quick-checkin-btn"
              onClick={onOpenCheckIn}
              className="flex items-center space-x-1.5 px-4 py-2 bg-[#F27D26] hover:opacity-90 text-black font-black text-xs rounded-full shadow-lg shadow-[#F27D26]/20 transition-transform active:scale-95 cursor-pointer uppercase tracking-wider"
            >
              <QrCode className="w-4 h-4" />
              <span className="hidden sm:inline">CHECK-IN RÁPIDO</span>
            </button>

            {/* Notifications Bell */}
            <button
              id="header-notif-btn"
              onClick={onOpenNotifications}
              className="relative p-2 text-zinc-400 hover:text-white hover:bg-[#111111] rounded-xl border border-transparent hover:border-[#1F1F1F] transition-colors"
              title="Notificações e Avisos"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifsCount > 0 && (
                <span className="absolute top-1 right-1 flex items-center justify-center min-w-4 h-4 px-1 text-[10px] font-black bg-[#F27D26] text-black rounded-full">
                  {unreadNotifsCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              id="header-cart-btn"
              onClick={onOpenCart}
              className="relative p-2 text-zinc-400 hover:text-white hover:bg-[#111111] rounded-xl border border-transparent hover:border-[#1F1F1F] transition-colors"
              title="Carrinho da Loja"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-[10px] font-black bg-[#F27D26] text-black rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Role Switcher Pill (Aluno vs Instrutor) */}
            <div className="bg-[#0A0A0A] border border-[#1F1F1F] p-1 rounded-xl flex items-center">
              <button
                id="role-switch-student"
                onClick={() => onRoleChange('student')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg flex items-center space-x-1 transition-all ${
                  role === 'student'
                    ? 'bg-[#1A1A1A] text-[#F27D26] border border-[#F27D26]/30'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Aluno</span>
              </button>
              <button
                id="role-switch-instructor"
                onClick={() => onRoleChange('instructor')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg flex items-center space-x-1 transition-all ${
                  role === 'instructor'
                    ? 'bg-[#F27D26]/20 text-[#F27D26] border border-[#F27D26]/40'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Instrutor</span>
              </button>
            </div>

            {/* Student Profile & Direct Logout (No multi-student switcher) */}
            {role === 'student' && (
              !isAuthenticated ? (
                <button
                  id="header-open-auth-btn"
                  onClick={onOpenAuthModal}
                  className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#1A1A1A] hover:bg-[#222222] text-[#F27D26] border border-[#F27D26]/40 rounded-xl font-bold text-xs transition-colors cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>ENTRAR / CADASTRAR</span>
                </button>
              ) : (
                <div className="flex items-center space-x-2">
                  {/* Direct Logout Button */}
                  <button
                    id="header-logout-btn"
                    onClick={onLogout}
                    className="px-3 py-1.5 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl border border-[#1F1F1F] hover:border-red-500/20 transition-colors cursor-pointer flex items-center space-x-1.5"
                    title="Sair da Conta"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-xs font-bold">Sair</span>
                  </button>
                </div>
              )
            )}

          </div>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="md:hidden flex items-center justify-around border-t border-zinc-900 bg-zinc-950 px-2 py-1.5 overflow-x-auto">
        <button
          onClick={() => onTabChange('workout')}
          className={`px-3 py-1 text-xs font-semibold rounded-lg flex flex-col items-center whitespace-nowrap ${
            activeTab === 'workout' ? 'text-orange-400 font-bold' : 'text-zinc-400'
          }`}
        >
          Treinos
        </button>
        <button
          onClick={() => onTabChange('checkin')}
          className={`px-3 py-1 text-xs font-semibold rounded-lg flex flex-col items-center whitespace-nowrap ${
            activeTab === 'checkin' ? 'text-orange-400 font-bold' : 'text-zinc-400'
          }`}
        >
          Check-in
        </button>
        <button
          onClick={() => onTabChange('notifications')}
          className={`px-3 py-1 text-xs font-semibold rounded-lg flex flex-col items-center whitespace-nowrap ${
            activeTab === 'notifications' ? 'text-orange-400 font-bold' : 'text-zinc-400'
          }`}
        >
          Pagamentos
        </button>
        <button
          onClick={() => onTabChange('metrics')}
          className={`px-3 py-1 text-xs font-semibold rounded-lg flex flex-col items-center whitespace-nowrap ${
            activeTab === 'metrics' ? 'text-orange-400 font-bold' : 'text-zinc-400'
          }`}
        >
          Métricas
        </button>
        <button
          onClick={() => onTabChange('shop')}
          className={`px-3 py-1 text-xs font-semibold rounded-lg flex flex-col items-center whitespace-nowrap ${
            activeTab === 'shop' ? 'text-orange-400 font-bold' : 'text-zinc-400'
          }`}
        >
          Loja
        </button>
      </div>
    </header>
  );
};
