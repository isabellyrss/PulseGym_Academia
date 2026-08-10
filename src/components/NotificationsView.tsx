import React, { useState } from 'react';
import { 
  Bell, 
  CreditCard, 
  CheckCircle2, 
  AlertTriangle, 
  Send, 
  QrCode, 
  Copy, 
  Clock, 
  Sparkles, 
  MessageSquare, 
  Smartphone, 
  Check, 
  ShieldAlert,
  Zap,
  ArrowRight,
  Sliders,
  CheckSquare,
  Square,
  Volume2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Student, PaymentNotification, MembershipPlan, UserRole } from '../types';

interface NotificationsViewProps {
  currentStudent: Student;
  notifications: PaymentNotification[];
  plans: MembershipPlan[];
  role: UserRole;
  onPayPlanPIX: (studentId: string) => void;
  onSendNotification: (notif: Omit<PaymentNotification, 'id' | 'sentAt' | 'read' | 'status'>) => void;
  students: Student[];
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  currentStudent,
  notifications,
  plans,
  role,
  onPayPlanPIX,
  onSendNotification,
  students
}) => {
  const [showPixModal, setShowPixModal] = useState<boolean>(false);
  const [copiedPix, setCopiedPix] = useState<boolean>(false);
  const [selectedNotifFilter, setSelectedNotifFilter] = useState<'all' | 'unread'>('all');

  // Push Notification Preferences State
  const [pushEnabled, setPushEnabled] = useState<boolean>(true);
  const [alertPlanExpiry, setAlertPlanExpiry] = useState<boolean>(true);
  const [alertPaymentDue, setAlertPaymentDue] = useState<boolean>(true);
  const [alertPromotions, setAlertPromotions] = useState<boolean>(true);
  const [alertWorkoutReminders, setAlertWorkoutReminders] = useState<boolean>(false);
  const [prefsSavedToast, setPrefsSavedToast] = useState<boolean>(false);

  // Instructor dispatch state
  const [targetStudentId, setTargetStudentId] = useState<string>(students[0]?.id || '');
  const [customMsgType, setCustomMsgType] = useState<'due_soon' | 'overdue' | 'renewal_success'>('due_soon');
  const [channelType, setChannelType] = useState<'whatsapp' | 'push' | 'email'>('whatsapp');
  const [dispatchSuccess, setDispatchSuccess] = useState<boolean>(false);

  const handleSavePreferences = () => {
    setPrefsSavedToast(true);
    setTimeout(() => setPrefsSavedToast(false), 3000);
  };

  const handleTestPushNotification = () => {
    onSendNotification({
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      studentPhone: currentStudent.phone,
      type: 'due_soon',
      title: '🔥 Promoção Especial: Combo Suplementos 20% OFF',
      message: 'Notificação Push de teste ativada! Apresente este alerta na recepção da Pulse Gym para garantir seu desconto exclusivo.',
      amount: 0,
      dueDate: currentStudent.dueDate,
      channel: 'push'
    });
  };

  const studentNotifs = notifications.filter(n => n.studentId === currentStudent.id);
  const filteredNotifs = selectedNotifFilter === 'unread' 
    ? studentNotifs.filter(n => !n.read) 
    : studentNotifs;

  const currentPlan = plans.find(p => p.id === currentStudent.planId) || plans[0];

  const pixKey = `00020126580014BR.GOV.BCB.PIX0136pulse-gym-pix-key-${currentStudent.id}-20265204000053039865405${currentStudent.monthlyFee.toFixed(2)}`;

  const handleCopyPix = () => {
    navigator.clipboard?.writeText(pixKey);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2500);
  };

  const handleConfirmPixPayment = () => {
    onPayPlanPIX(currentStudent.id);
    setShowPixModal(false);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#22c55e', '#f97316', '#ffffff']
    });
  };

  const handleInstructorDispatch = () => {
    const target = students.find(s => s.id === targetStudentId);
    if (!target) return;

    let title = 'Lembrete de Pagamento';
    let message = '';

    if (customMsgType === 'due_soon') {
      title = 'Vencimento Próximo';
      message = `Olá ${target.name.split(' ')[0]}! Sua mensalidade de R$ ${target.monthlyFee.toFixed(2)} vence em ${target.dueDate}. Pague via PIX para renovar seu acesso!`;
    } else if (customMsgType === 'overdue') {
      title = 'Plano Vencido - Ação Necessária';
      message = `Atenção ${target.name.split(' ')[0]}! Seu plano está vencido. O acesso à catraca foi temporariamente suspenso. Pague pelo app para liberar!`;
    } else {
      title = 'Confirmação de Renovação';
      message = `Obrigado ${target.name.split(' ')[0]}! Seu plano foi renovado com sucesso. Bom treino!`;
    }

    onSendNotification({
      studentId: target.id,
      studentName: target.name,
      studentPhone: target.phone,
      type: customMsgType,
      title,
      message,
      amount: target.monthlyFee,
      dueDate: target.dueDate,
      channel: channelType
    });

    setDispatchSuccess(true);
    setTimeout(() => setDispatchSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="bg-[#0A0A0A] p-6 rounded-3xl border border-[#1F1F1F] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xl">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-[#F27D26] uppercase tracking-widest mb-1">
            <Bell className="w-4 h-4 text-[#F27D26]" />
            <span>Notificações Automáticas & Faturamento</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight">
            Gestão de Planos & Lembretes
          </h1>
          <p className="text-sm text-zinc-400 mt-0.5">
            Acompanhe vencimentos, envie lembretes por WhatsApp e renove instantaneamente pelo PIX.
          </p>
        </div>

        {/* Status Badge */}
        <div className="flex items-center space-x-3 bg-[#050505] p-3 rounded-2xl border border-[#1F1F1F]">
          <div>
            <p className="text-[10px] text-zinc-500 uppercase font-semibold">Status Financeiro</p>
            <div className="flex items-center space-x-1.5 mt-0.5">
              {currentStudent.planStatus === 'active' && (
                <span className="px-2.5 py-1 text-xs font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Em Dia</span>
                </span>
              )}
              {currentStudent.planStatus === 'pending' && (
                <span className="px-2.5 py-1 text-xs font-black bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-full flex items-center space-x-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Vence em Breve</span>
                </span>
              )}
              {currentStudent.planStatus === 'overdue' && (
                <span className="px-2.5 py-1 text-xs font-black bg-red-500/10 text-red-400 border border-red-500/30 rounded-full flex items-center space-x-1">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Vencido (Acesso Bloqueado)</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Active Plan Details & PIX Renewal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Active Membership Card (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-3xl p-6 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Seu Plano Ativo</span>
              <span className="text-xs font-mono font-bold text-[#F27D26]">R$ {currentStudent.monthlyFee.toFixed(2)} / mês</span>
            </div>

            <div className="bg-[#050505] p-5 rounded-2xl border border-[#F27D26]/30 relative">
              <h2 className="text-xl font-black text-white uppercase italic">{currentStudent.planName}</h2>
              <p className="text-xs text-zinc-400 mt-1">Próximo Vencimento: <strong className="text-white">{currentStudent.dueDate}</strong></p>

              <div className="mt-4 pt-4 border-t border-[#1F1F1F] space-y-2">
                {currentPlan.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs text-zinc-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F27D26] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pay via PIX CTA */}
            <button
              id="open-pix-modal-btn"
              onClick={() => setShowPixModal(true)}
              className="mt-5 w-full py-3.5 px-4 bg-[#F27D26] hover:opacity-90 text-black font-black text-xs uppercase tracking-wider rounded-full shadow-xl shadow-[#F27D26]/20 flex items-center justify-center space-x-2 transition-transform active:scale-98 cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-black" />
              <span>{currentStudent.planStatus === 'overdue' ? 'Pagar Fatura Pendente via PIX' : 'Renovar Plano com PIX Instantâneo'}</span>
            </button>
          </div>

          {/* Push Notification Preferences Panel */}
          <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Sliders className="w-5 h-5 text-[#F27D26]" />
                <h3 className="text-base font-black text-white uppercase italic">Preferências de Notificação</h3>
              </div>
              <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${pushEnabled ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-zinc-800 text-zinc-500'}`}>
                {pushEnabled ? 'Push Ativo' : 'Push Inativo'}
              </span>
            </div>

            <p className="text-xs text-zinc-400 mb-4 leading-relaxed">
              Personalize quais alertas deseja receber diretamente no seu celular ou navegador.
            </p>

            <div className="space-y-3 text-xs">
              {/* Push Master Toggle */}
              <div className="p-3 bg-[#050505] rounded-2xl border border-[#1F1F1F] flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">Notificações Push no App</p>
                  <p className="text-[10px] text-zinc-500">Alertas instantâneos no dispositivo</p>
                </div>
                <button
                  onClick={() => setPushEnabled(!pushEnabled)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-[11px] transition-colors cursor-pointer ${
                    pushEnabled ? 'bg-[#F27D26] text-black font-black' : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {pushEnabled ? 'ATIVADO' : 'DESATIVADO'}
                </button>
              </div>

              {/* Plan Expiry Alert */}
              <button
                onClick={() => setAlertPlanExpiry(!alertPlanExpiry)}
                className="w-full p-3 bg-[#050505] hover:bg-[#111111] rounded-2xl border border-[#1F1F1F] flex items-center justify-between cursor-pointer text-left transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  {alertPlanExpiry ? <CheckSquare className="w-4 h-4 text-[#F27D26]" /> : <Square className="w-4 h-4 text-zinc-600" />}
                  <div>
                    <p className="font-bold text-white">Vencimento de Planos</p>
                    <p className="text-[10px] text-zinc-500">Aviso 5 dias antes da renovação</p>
                  </div>
                </div>
              </button>

              {/* Payment Due Alert */}
              <button
                onClick={() => setAlertPaymentDue(!alertPaymentDue)}
                className="w-full p-3 bg-[#050505] hover:bg-[#111111] rounded-2xl border border-[#1F1F1F] flex items-center justify-between cursor-pointer text-left transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  {alertPaymentDue ? <CheckSquare className="w-4 h-4 text-[#F27D26]" /> : <Square className="w-4 h-4 text-zinc-600" />}
                  <div>
                    <p className="font-bold text-white">Lembretes de Pagamento</p>
                    <p className="text-[10px] text-zinc-500">Cobranças e comprovantes PIX</p>
                  </div>
                </div>
              </button>

              {/* Special Promos Alert */}
              <button
                onClick={() => setAlertPromotions(!alertPromotions)}
                className="w-full p-3 bg-[#050505] hover:bg-[#111111] rounded-2xl border border-[#1F1F1F] flex items-center justify-between cursor-pointer text-left transition-colors"
              >
                <div className="flex items-center space-x-2.5">
                  {alertPromotions ? <CheckSquare className="w-4 h-4 text-[#F27D26]" /> : <Square className="w-4 h-4 text-zinc-600" />}
                  <div>
                    <p className="font-bold text-white">Promoções Especiais & Loja</p>
                    <p className="text-[10px] text-zinc-500">Descontos em suplementos e regatas</p>
                  </div>
                </div>
              </button>

              <div className="pt-2 flex gap-2">
                <button
                  onClick={handleSavePreferences}
                  className="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs rounded-xl border border-zinc-700 cursor-pointer text-center"
                >
                  Salvar Preferências
                </button>
                <button
                  onClick={handleTestPushNotification}
                  className="py-2.5 px-3 bg-[#F27D26]/20 hover:bg-[#F27D26]/30 text-[#F27D26] font-bold text-xs rounded-xl border border-[#F27D26]/40 cursor-pointer flex items-center justify-center space-x-1"
                  title="Simular alerta Push de teste"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Testar</span>
                </button>
              </div>

              {prefsSavedToast && (
                <p className="text-[11px] text-emerald-400 font-bold text-center pt-1 animate-pulse">
                  ✓ Preferências salvas com sucesso!
                </p>
              )}
            </div>
          </div>
          {role === 'instructor' && (
            <div className="bg-[#0A0A0A] border border-[#F27D26]/30 rounded-3xl p-6 shadow-xl">
              <div className="flex items-center space-x-2 mb-3">
                <Smartphone className="w-5 h-5 text-[#F27D26]" />
                <h3 className="text-base font-black text-white uppercase italic">Disparador de Lembretes Automáticos</h3>
              </div>
              <p className="text-xs text-zinc-400 mb-4">
                Envie cobranças amigáveis e notificações de renovação por WhatsApp, Push ou E-mail.
              </p>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-zinc-400 font-semibold mb-1">Selecione o Aluno:</label>
                  <select
                    value={targetStudentId}
                    onChange={(e) => setTargetStudentId(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl p-2.5"
                  >
                    {students.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.planStatus === 'overdue' ? 'VENCIDO' : s.planStatus === 'pending' ? 'PENDENTE' : 'EM DIA'})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-zinc-400 font-semibold mb-1">Modelo de Mensagem:</label>
                    <select
                      value={customMsgType}
                      onChange={(e) => setCustomMsgType(e.target.value as any)}
                      className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl p-2.5"
                    >
                      <option value="due_soon">Lembrete Vencimento</option>
                      <option value="overdue">Cobrança Vencido</option>
                      <option value="renewal_success">Confirmação Sucesso</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-zinc-400 font-semibold mb-1">Canal de Envio:</label>
                    <select
                      value={channelType}
                      onChange={(e) => setChannelType(e.target.value as any)}
                      className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl p-2.5"
                    >
                      <option value="whatsapp">WhatsApp</option>
                      <option value="push">Push Notification</option>
                      <option value="email">E-mail</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleInstructorDispatch}
                  className="w-full mt-2 py-3 bg-orange-500 hover:bg-orange-400 text-zinc-950 font-black text-xs rounded-xl shadow-lg flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Notificação Agora</span>
                </button>

                {dispatchSuccess && (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-center font-bold">
                    ✓ Notificação enviada com sucesso!
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Notification Feed (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-extrabold text-white flex items-center space-x-2">
                <Bell className="w-5 h-5 text-orange-500" />
                <span>Histórico de Notificações Recebidas</span>
              </h2>

              <div className="flex space-x-1 bg-zinc-950 p-1 rounded-xl border border-zinc-800 text-xs">
                <button
                  onClick={() => setSelectedNotifFilter('all')}
                  className={`px-3 py-1 rounded-lg font-bold ${
                    selectedNotifFilter === 'all' ? 'bg-zinc-800 text-orange-400' : 'text-zinc-400'
                  }`}
                >
                  Todas ({studentNotifs.length})
                </button>
                <button
                  onClick={() => setSelectedNotifFilter('unread')}
                  className={`px-3 py-1 rounded-lg font-bold ${
                    selectedNotifFilter === 'unread' ? 'bg-zinc-800 text-orange-400' : 'text-zinc-400'
                  }`}
                >
                  Não Lidas ({studentNotifs.filter(n => !n.read).length})
                </button>
              </div>
            </div>

            {/* Notifications List */}
            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
              {filteredNotifs.length === 0 ? (
                <p className="text-xs text-zinc-500 text-center py-10">Nenhuma notificação encontrada.</p>
              ) : (
                filteredNotifs.map(n => (
                  <div
                    key={n.id}
                    className={`p-4 rounded-2xl border transition-colors ${
                      n.type === 'overdue'
                        ? 'bg-red-500/10 border-red-500/30'
                        : n.type === 'due_soon'
                        ? 'bg-amber-500/10 border-amber-500/30'
                        : 'bg-zinc-950 border-zinc-800'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2">
                        {n.channel === 'whatsapp' && (
                          <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                            WhatsApp
                          </span>
                        )}
                        {n.channel === 'push' && (
                          <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30">
                            Push
                          </span>
                        )}
                        <h4 className="text-xs font-extrabold text-white">{n.title}</h4>
                      </div>
                      <span className="text-[10px] text-zinc-500">{n.sentAt}</span>
                    </div>

                    <p className="text-xs text-zinc-300 mt-2 leading-relaxed">{n.message}</p>

                    <div className="mt-3 flex items-center justify-between text-[11px] pt-2 border-t border-zinc-800/60">
                      <span className="text-zinc-400 font-medium">Valor: <strong className="text-white">R$ {n.amount.toFixed(2)}</strong></span>
                      
                      {n.type === 'overdue' || n.type === 'due_soon' ? (
                        <button
                          onClick={() => setShowPixModal(true)}
                          className="text-orange-400 font-bold hover:underline flex items-center space-x-1 cursor-pointer"
                        >
                          <span>Pagar Agora com PIX</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      ) : (
                        <span className="text-emerald-400 font-bold">✓ Confirmado</span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </div>

      {/* PIX Payment Modal */}
      {showPixModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-md w-full p-6 space-y-5 text-center shadow-2xl relative">
            
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-white flex items-center space-x-2">
                <QrCode className="w-5 h-5 text-orange-500" />
                <span>Pagamento via PIX Instantâneo</span>
              </h3>
              <button
                onClick={() => setShowPixModal(false)}
                className="text-zinc-400 hover:text-white font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-zinc-400">
              Escaneie o QR Code abaixo com o app do seu banco ou copie a chave PIX. Seu plano será renovado na hora!
            </p>

            {/* Simulated PIX QR Code Box */}
            <div className="bg-white p-4 rounded-2xl inline-block shadow-inner border-2 border-orange-500/40 my-2">
              <div className="w-44 h-44 bg-zinc-950 rounded-xl p-2 flex flex-col items-center justify-center relative">
                <div className="grid grid-cols-6 gap-1 w-full h-full">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div
                      key={i}
                      className={`rounded-sm ${i % 2 === 0 ? 'bg-orange-500' : i % 5 === 0 ? 'bg-zinc-100' : 'bg-zinc-800'}`}
                    ></div>
                  ))}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 bg-zinc-950 rounded-lg border border-orange-500 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-orange-500 fill-orange-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* Total Amount Box */}
            <div className="bg-zinc-950 p-3 rounded-2xl border border-zinc-800">
              <p className="text-[11px] text-zinc-500 uppercase font-semibold">Valor da Fatura:</p>
              <p className="text-2xl font-black text-orange-400">R$ {currentStudent.monthlyFee.toFixed(2)}</p>
            </div>

            {/* Copy PIX Key Button */}
            <div className="space-y-2">
              <button
                onClick={handleCopyPix}
                className="w-full py-2.5 px-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs rounded-xl border border-zinc-700 flex items-center justify-center space-x-2 cursor-pointer"
              >
                {copiedPix ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-orange-400" />}
                <span>{copiedPix ? 'Chave PIX Copiada!' : 'Copiar Chave PIX (Copia e Cola)'}</span>
              </button>

              <button
                onClick={handleConfirmPixPayment}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-zinc-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-xl flex items-center justify-center space-x-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simular Confirmação de Pagamento PIX</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
