import React, { useState, useEffect } from 'react';
import { 
  QrCode, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  RefreshCw, 
  ShieldCheck, 
  Users, 
  Search, 
  Sparkles, 
  Clock, 
  Activity,
  DoorOpen,
  CalendarCheck,
  CreditCard,
  Flame
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Student, CheckInRecord, UserRole } from '../types';

interface CheckInViewProps {
  currentStudent: Student;
  checkInHistory: CheckInRecord[];
  role: UserRole;
  onPerformCheckIn: (studentId: string, gateName?: 'Catraca Principal' | 'Entrada VIP' | 'Sala Cross') => { success: boolean; message: string };
  onNavigateToPayment: () => void;
  students: Student[];
}

export const CheckInView: React.FC<CheckInViewProps> = ({
  currentStudent,
  checkInHistory,
  role,
  onPerformCheckIn,
  onNavigateToPayment,
  students
}) => {
  const [pinCode, setPinCode] = useState(currentStudent.code || '849201');
  const [selectedGate, setSelectedGate] = useState<'Catraca Principal' | 'Entrada VIP' | 'Sala Cross'>('Catraca Principal');
  const [lastCheckInResult, setLastCheckInResult] = useState<{ success: boolean; message: string } | null>(null);
  const [manualSearch, setManualSearch] = useState('');
  const [gateOverrideActive, setGateOverrideActive] = useState(true);
  const [qrTimer, setQrTimer] = useState(30);

  // Countdown timer for QR Refresh simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setQrTimer((prev) => (prev > 1 ? prev - 1 : 30));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleGenerateNewQr = () => {
    const randomPin = Math.floor(100000 + Math.random() * 900000).toString();
    setPinCode(randomPin);
    setQrTimer(30);
  };

  const handleCheckInSubmit = (studentIdToUse?: string) => {
    const id = studentIdToUse || currentStudent.id;
    const result = onPerformCheckIn(id, selectedGate);
    setLastCheckInResult(result);

    if (result.success) {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f97316', '#ff8c00', '#ffffff']
      });
    }
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(manualSearch.toLowerCase()) || 
    s.cpf.includes(manualSearch) ||
    s.code.includes(manualSearch)
  );

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Mode Heading */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0A0A0A] p-6 rounded-3xl border border-[#1F1F1F] relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F27D26]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-[#F27D26] uppercase tracking-widest mb-1">
            <Activity className="w-4 h-4 text-[#F27D26]" />
            <span>Sistema Integrado de Catraca & Acesso</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight">
            {role === 'student' ? 'Seu Passe de Acesso Digital' : 'Terminal de Controle de Catracas'}
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            {role === 'student' 
              ? 'Aproxime o QR Code na catraca de entrada ou digite seu código individual.'
              : 'Monitore entradas em tempo real, gerencie acessos e libere catracas.'}
          </p>
        </div>

        {/* Quick Stats Pill */}
        <div className="flex items-center space-x-3 bg-[#050505] p-3 rounded-2xl border border-[#1F1F1F]">
          <div className="flex items-center space-x-2 px-3 py-1.5 bg-[#F27D26]/10 rounded-xl border border-[#F27D26]/20 text-[#F27D26]">
            <CalendarCheck className="w-4 h-4" />
            <div>
              <p className="text-[10px] text-zinc-400 font-medium uppercase">Check-ins Mês</p>
              <p className="text-sm font-black text-white">{currentStudent.checkinsThisMonth} dias</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 px-3 py-1.5 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400">
            <Flame className="w-4 h-4" />
            <div>
              <p className="text-[10px] text-zinc-400 font-medium uppercase">Sequência</p>
              <p className="text-sm font-black text-white">{currentStudent.streakDays} dias seguidos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: QR Pass Card (4 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Digital QR Code Pass Card */}
          <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-3xl p-6 shadow-2xl relative overflow-hidden text-center">
            
            {/* Status Badge */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-[#F27D26]" />
                <span>Passe Válido</span>
              </span>

              <span className={`px-2.5 py-1 text-[11px] font-extrabold rounded-full border ${
                currentStudent.planStatus === 'active'
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : currentStudent.planStatus === 'pending'
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                  : 'bg-red-500/10 text-red-400 border-red-500/30'
              }`}>
                {currentStudent.planStatus === 'active' && '● PLANO ATIVO'}
                {currentStudent.planStatus === 'pending' && '▲ VENCIMENTO PRÓXIMO'}
                {currentStudent.planStatus === 'overdue' && '✕ PLANO VENCIDO'}
              </span>
            </div>

            {/* Member Card Header */}
            <div className="flex items-center space-x-3 text-left mb-6 p-3 bg-[#050505] rounded-2xl border border-[#1F1F1F]">
              <img
                src={currentStudent.avatar}
                alt={currentStudent.name}
                className="w-12 h-12 rounded-xl object-cover ring-2 ring-[#F27D26]/40"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-bold text-white truncate">{currentStudent.name}</h3>
                <p className="text-xs text-[#F27D26] font-semibold truncate">{currentStudent.planName}</p>
                <p className="text-[10px] text-zinc-500">CPF: {currentStudent.cpf}</p>
              </div>
            </div>

            {/* Simulated QR Code Graphics */}
            <div className="relative inline-block p-4 bg-white rounded-2xl shadow-inner border-4 border-[#F27D26]/40 my-2">
              <div className="w-48 h-48 bg-[#050505] rounded-xl p-3 flex flex-col items-center justify-center relative overflow-hidden group">
                
                {/* Simulated QR Code Blocks */}
                <div className="grid grid-cols-6 gap-1.5 w-full h-full opacity-90">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div
                      key={i}
                      className={`rounded-sm transition-opacity duration-300 ${
                        (i * 7 + pinCode.charCodeAt(i % pinCode.length)) % 3 === 0
                          ? 'bg-[#F27D26]'
                          : (i * 3) % 2 === 0
                          ? 'bg-zinc-100'
                          : 'bg-zinc-800'
                      }`}
                    ></div>
                  ))}
                </div>

                {/* Center Pulse Logo in QR */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 bg-[#050505] rounded-xl border-2 border-[#F27D26] flex items-center justify-center shadow-lg">
                    <QrCode className="w-6 h-6 text-[#F27D26]" />
                  </div>
                </div>

                {/* Animated Scanner Laser Line */}
                <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#F27D26] to-transparent shadow-[0_0_15px_#F27D26] animate-pulse pointer-events-none"></div>
              </div>
            </div>

            {/* Timer & Refresh */}
            <div className="mt-4 flex items-center justify-between text-xs text-zinc-400 px-2">
              <div className="flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Atualiza em <strong className="text-white">{qrTimer}s</strong></span>
              </div>
              <button
                onClick={handleGenerateNewQr}
                className="flex items-center space-x-1 text-[#F27D26] hover:opacity-80 font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Atualizar QR</span>
              </button>
            </div>

            {/* PIN Code Box */}
            <div className="mt-4 bg-[#050505] p-3 rounded-2xl border border-[#1F1F1F]">
              <p className="text-[11px] text-zinc-400 uppercase font-semibold mb-1">Ou Digite na Catraca:</p>
              <div className="text-2xl font-mono font-black text-[#F27D26] tracking-widest">
                {pinCode}
              </div>
            </div>

            {/* Check-in Trigger Action Button */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
                <span>Ponto de Entrada:</span>
                <select
                  value={selectedGate}
                  onChange={(e) => setSelectedGate(e.target.value as any)}
                  className="bg-[#050505] border border-[#1F1F1F] text-white rounded-lg px-2 py-1 text-xs focus:ring-1 focus:ring-[#F27D26]"
                >
                  <option value="Catraca Principal">Catraca Principal</option>
                  <option value="Entrada VIP">Entrada VIP</option>
                  <option value="Sala Cross">Sala Crossfit</option>
                </select>
              </div>

              <button
                id="do-checkin-action-btn"
                onClick={() => handleCheckInSubmit()}
                className="w-full py-3.5 px-4 bg-[#F27D26] hover:opacity-90 text-black font-black text-xs uppercase tracking-wider rounded-full shadow-xl shadow-[#F27D26]/20 flex items-center justify-center space-x-2 transition-transform active:scale-98 cursor-pointer"
              >
                <DoorOpen className="w-5 h-5 text-black" />
                <span>Fazer Check-In Agora</span>
              </button>
            </div>

            {/* Checkin Result Feedback */}
            {lastCheckInResult && (
              <div className={`mt-4 p-4 rounded-2xl border text-left flex items-start space-x-3 ${
                lastCheckInResult.success
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-red-500/10 border-red-500/30 text-red-300'
              }`}>
                {lastCheckInResult.success ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wide">
                    {lastCheckInResult.success ? 'Acesso Liberado!' : 'Acesso Negado'}
                  </p>
                  <p className="text-xs mt-0.5 leading-relaxed">{lastCheckInResult.message}</p>
                  
                  {!lastCheckInResult.success && currentStudent.planStatus === 'overdue' && (
                    <button
                      onClick={onNavigateToPayment}
                      className="mt-2 text-xs font-extrabold underline text-orange-400 hover:text-orange-300 flex items-center space-x-1 cursor-pointer"
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Renovar e Pagar Mensalidade pelo PIX</span>
                    </button>
                  )}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Right Column: Instructor Gate Monitor & Recent Access History (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Gate Terminal Controller (Instrutor Tools) */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <DoorOpen className="w-5 h-5 text-orange-500" />
                <h2 className="text-base font-extrabold text-white">Status da Catraca Digital</h2>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-zinc-400">Modo Automático:</span>
                <button
                  onClick={() => setGateOverrideActive(!gateOverrideActive)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                    gateOverrideActive ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
                  }`}
                >
                  {gateOverrideActive ? 'LIBERADA (ON)' : 'BLOQUEADA (OFF)'}
                </button>
              </div>
            </div>

            {/* Gate Search for Manual Override */}
            {role === 'instructor' && (
              <div className="mb-4 bg-zinc-950 p-3 rounded-2xl border border-zinc-800">
                <p className="text-xs font-bold text-zinc-300 mb-2 flex items-center space-x-1">
                  <Search className="w-3.5 h-3.5 text-orange-500" />
                  <span>Liberar Acesso Manual para Aluno:</span>
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Buscar por Nome, CPF ou Código..."
                    value={manualSearch}
                    onChange={(e) => setManualSearch(e.target.value)}
                    className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  />
                </div>

                {/* Filtered Students List */}
                {manualSearch.length > 0 && (
                  <div className="mt-2 max-h-40 overflow-y-auto space-y-1 bg-zinc-900 p-2 rounded-xl border border-zinc-800">
                    {filteredStudents.length === 0 ? (
                      <p className="text-xs text-zinc-500 p-2 text-center">Nenhum aluno encontrado.</p>
                    ) : (
                      filteredStudents.map(std => (
                        <div key={std.id} className="flex items-center justify-between p-2 hover:bg-zinc-800 rounded-xl text-xs">
                          <div className="flex items-center space-x-2">
                            <img src={std.avatar} alt={std.name} className="w-6 h-6 rounded-full object-cover" />
                            <div>
                              <p className="font-bold text-white">{std.name}</p>
                              <p className="text-[10px] text-zinc-400">{std.planName} • CPF: {std.cpf}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              handleCheckInSubmit(std.id);
                              setManualSearch('');
                            }}
                            className="px-2.5 py-1 bg-orange-500 text-zinc-950 font-bold rounded-lg text-[11px] hover:bg-orange-400 cursor-pointer"
                          >
                            Liberar Catraca
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Access Feed Log */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Histórico de Entradas em Tempo Real</h3>
                <span className="text-[11px] text-zinc-500">{checkInHistory.length} registros</span>
              </div>

              <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                {checkInHistory.length === 0 ? (
                  <p className="text-xs text-zinc-500 text-center py-8">Nenhum check-in registrado hoje.</p>
                ) : (
                  checkInHistory.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3.5 bg-zinc-950/80 hover:bg-zinc-950 rounded-2xl border border-zinc-800/80 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={item.studentAvatar}
                          alt={item.studentName}
                          className="w-10 h-10 rounded-xl object-cover ring-1 ring-zinc-800"
                        />
                        <div>
                          <p className="text-xs font-bold text-white">{item.studentName}</p>
                          <div className="flex items-center space-x-2 text-[11px] text-zinc-400 mt-0.5">
                            <span className="text-orange-400 font-semibold">{item.gate}</span>
                            <span>•</span>
                            <span>{item.timestamp}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        {item.status === 'approved' && (
                          <span className="px-2.5 py-1 text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center space-x-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Aprovado</span>
                          </span>
                        )}
                        {item.status === 'warning' && (
                          <span className="px-2.5 py-1 text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-full flex items-center space-x-1">
                            <AlertTriangle className="w-3 h-3" />
                            <span>Alerta</span>
                          </span>
                        )}
                        {item.status === 'rejected' && (
                          <span className="px-2.5 py-1 text-[10px] font-bold bg-red-500/10 text-red-400 border border-red-500/30 rounded-full flex items-center space-x-1">
                            <XCircle className="w-3 h-3" />
                            <span>Bloqueado</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
