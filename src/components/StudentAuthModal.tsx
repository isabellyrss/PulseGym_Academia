import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  Mail, 
  CreditCard, 
  Phone, 
  Target, 
  Dumbbell, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  UserPlus,
  LogIn,
  X,
  Flame,
  KeyRound,
  Check,
  HeartHandshake
} from 'lucide-react';
import { Student, MembershipPlan } from '../types';
import { INSTRUCTORS } from '../data/instructors';

interface StudentAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  students: Student[];
  plans: MembershipPlan[];
  onLogin: (studentId: string) => void;
  onRegister: (studentData: {
    name: string;
    email: string;
    phone: string;
    cpf: string;
    goal: string;
    planId: string;
    password?: string;
    instructorName?: string;
  }) => void;
  isInitialScreen?: boolean;
}

export const StudentAuthModal: React.FC<StudentAuthModalProps> = ({
  isOpen,
  onClose,
  students,
  plans,
  onLogin,
  onRegister,
  isInitialScreen = false
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(students.length === 0 ? 'register' : 'login');
  
  // Login Form State
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register Form State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('(11) 98877-6655');
  const [regCpf, setRegCpf] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regGoal, setRegGoal] = useState('Ganho de Massa Muscular (Hipertrofia)');
  const [selectedPlanId, setSelectedPlanId] = useState(plans[0]?.id || 'plan_trimestral');
  const [selectedInstructorName, setSelectedInstructorName] = useState(INSTRUCTORS[0].name);
  const [instructorGenderFilter, setInstructorGenderFilter] = useState<'Todos' | 'Feminino' | 'Masculino'>('Todos');
  const [regError, setRegError] = useState('');
  const [registeredSuccess, setRegisteredSuccess] = useState(false);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!loginIdentifier.trim()) {
      setLoginError('Por favor, informe seu E-mail ou CPF.');
      return;
    }

    if (!loginPassword.trim()) {
      setLoginError('Por favor, informe a senha cadastrada.');
      return;
    }

    const cleanInput = loginIdentifier.trim().toLowerCase();
    const cleanCpfInput = cleanInput.replaceAll('.', '').replaceAll('-', '');

    const foundStudent = students.find(s => 
      s.email.toLowerCase() === cleanInput || 
      s.cpf.replaceAll('.', '').replaceAll('-', '') === cleanCpfInput ||
      s.name.toLowerCase() === cleanInput
    );

    if (!foundStudent) {
      setLoginError('Aluno não encontrado. Verifique seu e-mail/CPF ou cadastre-se abaixo.');
      return;
    }

    // Strict Password Validation
    const expectedPassword = foundStudent.password || '123456';
    if (loginPassword.trim() !== expectedPassword.trim()) {
      setLoginError('Senha incorreta! Digite exatamente a senha criada ao se cadastrar.');
      return;
    }

    onLogin(foundStudent.id);
    onClose();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');

    if (!regName.trim() || !regEmail.trim()) {
      setRegError('Preencha os campos obrigatórios (Nome e E-mail).');
      return;
    }

    if (!regPassword.trim() || regPassword.trim().length < 4) {
      setRegError('Por favor, crie uma senha de acesso com no mínimo 4 caracteres.');
      return;
    }

    const cleanEmail = regEmail.trim().toLowerCase();
    const cleanCpf = regCpf.trim() ? regCpf.trim().replaceAll('.', '').replaceAll('-', '') : '';

    // Check if email or CPF (if provided) already exists
    const existingStudent = students.find(s => 
      s.email.toLowerCase() === cleanEmail ||
      (cleanCpf && s.cpf.replaceAll('.', '').replaceAll('-', '') === cleanCpf)
    );

    if (existingStudent) {
      setRegError('Este E-mail ou CPF já está cadastrado no sistema. Vá para a aba Login e digite a sua senha.');
      return;
    }

    const finalCpf = regCpf.trim() || `000.${Math.floor(100 + Math.random() * 900)}.${Math.floor(100 + Math.random() * 900)}-00`;

    onRegister({
      name: regName.trim(),
      email: regEmail.trim(),
      phone: regPhone.trim(),
      cpf: finalCpf,
      goal: regGoal,
      planId: selectedPlanId,
      password: regPassword.trim(),
      instructorName: selectedInstructorName
    });

    setRegisteredSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  const handleQuickDemoLogin = (student: Student) => {
    setLoginIdentifier(student.email);
    if (student.password) {
      setLoginPassword(student.password);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-xl bg-[#0A0A0A] border border-[#1F1F1F] rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Header Banner */}
        <div className="relative p-6 bg-gradient-to-r from-zinc-900 via-[#111111] to-[#0A0A0A] border-b border-[#1F1F1F]">
          {!isInitialScreen && (
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white rounded-full bg-zinc-900/60 hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-[#F27D26] text-black font-black flex items-center justify-center text-xl shadow-lg shadow-[#F27D26]/20">
              <Dumbbell className="w-6 h-6 text-black transform -rotate-12" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
                  PULSE<span className="text-[#F27D26]">GYM</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#F27D26]/20 text-[#F27D26] border border-[#F27D26]/30">
                  Portal do Aluno
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Acesse suas fichas de treino, passe de catraca e loja virtual.
              </p>
            </div>
          </div>

          {/* Tab Selection */}
          <div className="mt-6 flex bg-[#050505] p-1 rounded-2xl border border-[#1F1F1F]">
            <button
              id="auth-tab-login"
              onClick={() => { setActiveTab('login'); setLoginError(''); }}
              className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                activeTab === 'login'
                  ? 'bg-[#1A1A1A] text-[#F27D26] border border-[#F27D26]/30 shadow-md'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>ENTRAR (LOGIN)</span>
            </button>

            <button
              id="auth-tab-register"
              onClick={() => { setActiveTab('register'); setRegError(''); }}
              className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                activeTab === 'register'
                  ? 'bg-[#1A1A1A] text-[#F27D26] border border-[#F27D26]/30 shadow-md'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>CADASTRAR NOVO ALUNO</span>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {registeredSuccess ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30 animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-white uppercase italic">Cadastro Realizado com Sucesso!</h3>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                Sua ficha de treino personalizada e passe digital de catraca foram gerados. Redirecionando para o app...
              </p>
            </div>
          ) : activeTab === 'login' ? (
            /* --- LOGIN FORM --- */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {loginError && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-2xl text-xs text-red-400 font-medium">
                  {loginError}
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1.5">
                  E-mail ou CPF do Aluno
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="lucas.silva@email.com ou CPF"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    className="w-full bg-[#050505] border border-[#1F1F1F] rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1.5">
                  Senha de Acesso
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    required
                    placeholder="Digite a senha cadastrada"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-[#050505] border border-[#1F1F1F] rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                  />
                </div>
              </div>

              <button
                type="submit"
                id="student-login-submit-btn"
                className="w-full py-3.5 bg-[#F27D26] hover:opacity-90 text-black font-black text-xs uppercase tracking-wider rounded-full shadow-lg shadow-[#F27D26]/20 flex items-center justify-center space-x-2 transition-transform active:scale-98 cursor-pointer"
              >
                <span>ENTRAR NO PORTAL DO ALUNO</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="mt-6 pt-4 border-t border-[#1F1F1F] text-center">
                <p className="text-xs text-zinc-400">
                  Ainda não tem conta de aluno?{' '}
                  <button
                    type="button"
                    onClick={() => setActiveTab('register')}
                    className="text-[#F27D26] font-bold hover:underline cursor-pointer"
                  >
                    Cadastre-se aqui
                  </button>
                </p>
              </div>
            </form>
          ) : (
            /* --- REGISTER FORM --- */
            <form onSubmit={handleRegisterSubmit} className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              {regError && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-2xl text-xs text-red-400 font-medium">
                  {regError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">
                    Nome Completo *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="Ex: Gabriel Alves"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full bg-[#050505] border border-[#1F1F1F] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">
                    E-mail *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="seu.email@exemplo.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full bg-[#050505] border border-[#1F1F1F] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">
                    Telefone / WhatsApp
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="(11) 98888-7777"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      className="w-full bg-[#050505] border border-[#1F1F1F] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">
                    Objetivo Principal de Treino
                  </label>
                  <div className="relative">
                    <Target className="w-4 h-4 text-[#F27D26] absolute left-3 top-3" />
                    <select
                      value={regGoal}
                      onChange={(e) => setRegGoal(e.target.value)}
                      className="w-full bg-[#050505] border border-[#1F1F1F] rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                    >
                      <option value="Ganho de Massa Muscular (Hipertrofia)">Ganho de Massa Muscular (Hipertrofia)</option>
                      <option value="Emagrecimento & Definição">Emagrecimento & Definição</option>
                      <option value="Condicionamento & Resistência">Condicionamento & Resistência</option>
                      <option value="Powerlifting / Ganho de Força">Powerlifting / Ganho de Força</option>
                      <option value="Saúde & Qualidade de Vida">Saúde & Qualidade de Vida</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">
                  Crie uma Senha *
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    placeholder="Mínimo 4 caracteres"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full bg-[#050505] border border-[#1F1F1F] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                  />
                </div>
              </div>

              {/* Instructor Choice Section */}
              <div className="p-3 bg-[#050505] border border-[#1F1F1F] rounded-2xl space-y-2.5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-300 uppercase flex items-center space-x-1.5">
                      <HeartHandshake className="w-3.5 h-3.5 text-[#F27D26]" />
                      <span>Escolha seu(sua) Instrutor(a) Pessoal</span>
                    </label>
                    <p className="text-[10px] text-zinc-400 mt-0.5">
                      Sinta-se à vontade para escolher entre instrutora mulher ou homem:
                    </p>
                  </div>

                  <div className="flex items-center space-x-1 bg-[#0A0A0A] p-0.5 rounded-lg border border-[#1F1F1F]">
                    {(['Todos', 'Feminino', 'Masculino'] as const).map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setInstructorGenderFilter(filter)}
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition-all cursor-pointer ${
                          instructorGenderFilter === filter
                            ? 'bg-[#F27D26] text-black'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {filter === 'Todos' ? 'Todos' : filter === 'Feminino' ? '👩 Mulheres' : '👨 Homens'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {INSTRUCTORS
                    .filter(inst => instructorGenderFilter === 'Todos' || inst.gender === instructorGenderFilter)
                    .map((inst) => {
                      const isSelected = selectedInstructorName === inst.name;
                      return (
                        <div
                          key={inst.id}
                          onClick={() => setSelectedInstructorName(inst.name)}
                          className={`p-2 rounded-xl border cursor-pointer transition-all flex items-center space-x-2 ${
                            isSelected
                              ? 'bg-[#F27D26]/10 border-[#F27D26]'
                              : 'bg-[#0A0A0A] border-[#1F1F1F] hover:border-zinc-700'
                          }`}
                        >
                          <img
                            src={inst.avatar}
                            alt={inst.name}
                            className="w-8 h-8 rounded-lg object-cover ring-1 ring-white/10 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between">
                              <p className="text-xs font-bold text-white truncate">{inst.name}</p>
                              <span className={`text-[8px] font-extrabold px-1 py-0.2 rounded-full ${
                                inst.gender === 'Feminino'
                                  ? 'bg-pink-500/10 text-pink-400'
                                  : 'bg-blue-500/10 text-blue-400'
                              }`}>
                                {inst.gender === 'Feminino' ? 'Mulher' : 'Homem'}
                              </span>
                            </div>
                            <p className="text-[9px] text-zinc-400 truncate">{inst.specialty}</p>
                          </div>
                          {isSelected && (
                            <div className="w-3.5 h-3.5 rounded-full bg-[#F27D26] text-black flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Select Plan Card Options */}
              <div className="p-3 bg-[#050505] border border-[#1F1F1F] rounded-2xl space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-2">
                    Escolha o Plano de Matrícula (Mensal / Trimestral / Anual)
                  </label>
                  <div className="space-y-2">
                    {plans.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => setSelectedPlanId(p.id)}
                        className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                          selectedPlanId === p.id
                            ? 'bg-[#1A1A1A] border-[#F27D26]/50 shadow-md'
                            : 'bg-[#0A0A0A] border-[#1F1F1F] hover:bg-[#111111]'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            selectedPlanId === p.id ? 'border-[#F27D26] bg-[#F27D26]' : 'border-zinc-600'
                          }`}>
                            {selectedPlanId === p.id && <div className="w-1.5 h-1.5 rounded-full bg-black"></div>}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-white">{p.name}</p>
                            <p className="text-[10px] text-zinc-400">{p.description}</p>
                          </div>
                        </div>
                        <span className="text-xs font-black text-[#F27D26]">R$ {p.price}/mês</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#1F1F1F]">
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">
                    CPF para Emissão de Contrato do Plano <span className="text-zinc-[#A1A1AA] font-normal">(Opcional por Segurança)</span>
                  </label>
                  <div className="relative">
                    <CreditCard className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="Ex: 123.456.789-00 (Opcional)"
                      value={regCpf}
                      onChange={(e) => setRegCpf(e.target.value)}
                      className="w-full bg-[#0A0A0A] border border-[#1F1F1F] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                id="student-register-submit-btn"
                className="w-full py-3.5 bg-[#F27D26] hover:opacity-90 text-black font-black text-xs uppercase tracking-wider rounded-full shadow-lg shadow-[#F27D26]/20 flex items-center justify-center space-x-2 transition-transform active:scale-98 cursor-pointer mt-2"
              >
                <Sparkles className="w-4 h-4 fill-black" />
                <span>CONCLUIR CADASTRO E ENTRAR</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
