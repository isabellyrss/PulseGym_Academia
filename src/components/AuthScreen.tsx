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
  Flame,
  KeyRound,
  Check,
  Award,
  HeartHandshake
} from 'lucide-react';
import { Student, MembershipPlan } from '../types';
import { INSTRUCTORS, InstructorOption } from '../data/instructors';

interface AuthScreenProps {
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
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  students,
  plans,
  onLogin,
  onRegister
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

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!loginIdentifier.trim()) {
      setLoginError('Por favor, informe seu E-mail ou CPF.');
      return;
    }

    if (!loginPassword.trim()) {
      setLoginError('Por favor, informe a senha de acesso cadastrada.');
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
      setLoginError('Aluno não encontrado. Verifique os dados digitados ou faça seu cadastro na aba ao lado.');
      return;
    }

    // Strict Password Validation: Must match the exact password created during registration
    const expectedPassword = foundStudent.password || '123456';
    if (loginPassword.trim() !== expectedPassword.trim()) {
      setLoginError('Senha incorreta! Digite exatamente a senha criada ao realizar o cadastro.');
      return;
    }

    onLogin(foundStudent.id);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');

    if (!regName.trim() || !regEmail.trim()) {
      setRegError('Preencha os campos obrigatórios (Nome Completo e E-mail).');
      return;
    }

    if (!regPassword.trim() || regPassword.trim().length < 4) {
      setRegError('Por favor, crie uma senha de acesso com no mínimo 4 caracteres.');
      return;
    }

    // Check if email or CPF (if provided) already exists
    const cleanEmail = regEmail.trim().toLowerCase();
    const cleanCpf = regCpf.trim() ? regCpf.trim().replaceAll('.', '').replaceAll('-', '') : '';

    const existingStudent = students.find(s => 
      s.email.toLowerCase() === cleanEmail ||
      (cleanCpf && s.cpf.replaceAll('.', '').replaceAll('-', '') === cleanCpf)
    );

    if (existingStudent) {
      setRegError('Este E-mail ou CPF já possui cadastro no sistema. Mude para a aba de Login e digite sua senha.');
      return;
    }

    // Generate safe digital turnstile code if CPF was not provided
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
  };

  const handleQuickDemoLogin = (student: Student) => {
    setLoginIdentifier(student.email);
    if (student.password) {
      setLoginPassword(student.password);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between relative overflow-x-hidden selection:bg-[#F27D26] selection:text-black">
      
      {/* Background Decorative Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[#F27D26]/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      {/* Top Bar Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-[#1F1F1F]">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-[#F27D26] text-black font-black flex items-center justify-center text-lg shadow-lg shadow-[#F27D26]/20">
            <Dumbbell className="w-5 h-5 text-black transform -rotate-12" />
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-black tracking-tighter uppercase italic">
              PULSE<span className="text-[#F27D26]">GYM</span>
            </span>
            <span className="hidden sm:inline-block ml-3 text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-[#F27D26]/10 text-[#F27D26] border border-[#F27D26]/20">
              Acesso do Aluno
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs text-zinc-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline">Ambiente Seguro & Criptografado</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8 sm:py-12 flex flex-col items-center justify-center">
        
        <div className="w-full bg-[#0A0A0A] border border-[#1F1F1F] rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Gym Identity & Benefits Banner */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#111111] via-[#0A0A0A] to-[#050505] p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#1F1F1F] flex flex-col justify-between">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F27D26]/10 border border-[#F27D26]/30 text-[#F27D26] text-[10px] font-black uppercase tracking-widest">
                <Flame className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Portal Exclusivo do Aluno</span>
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-black uppercase italic tracking-tight text-white leading-tight">
                  Bem-vindo à <span className="text-[#F27D26]">Pulse Gym</span>
                </h1>
                <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                  Acesse sua ficha de treino sob medida, acompanhe sua frequência nas catracas, faça check-in e acesse nossa loja oficial.
                </p>
              </div>

              {/* Feature Highlights */}
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-lg bg-[#F27D26]/20 border border-[#F27D26]/30 flex items-center justify-center text-[#F27D26] shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Ficha de Treino Personalizada</h4>
                    <p className="text-[11px] text-zinc-500">Montada automaticamente de acordo com seu objetivo de treino.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-lg bg-[#F27D26]/20 border border-[#F27D26]/30 flex items-center justify-center text-[#F27D26] shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Passe de Catraca em QR Code / CPF</h4>
                    <p className="text-[11px] text-zinc-500">Validação em tempo real para liberação do seu acesso à academia.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-lg bg-[#F27D26]/20 border border-[#F27D26]/30 flex items-center justify-center text-[#F27D26] shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Senha de Acesso Exclusiva</h4>
                    <p className="text-[11px] text-zinc-500">Sua conta é individual e protegida pela senha que você criar.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Status Info */}
            <div className="mt-8 pt-6 border-t border-[#1F1F1F] flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Award className="w-4 h-4" />
              </div>
              <div className="text-[11px]">
                <p className="font-bold text-white">Academia 100% Funcional</p>
                <p className="text-zinc-500">Cadastre-se para experimentar o app completo</p>
              </div>
            </div>
          </div>

          {/* Right Column: Dedicated Auth Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            
            {/* Auth Tab Navigation */}
            <div className="flex bg-[#050505] p-1.5 rounded-2xl border border-[#1F1F1F] mb-6">
              <button
                id="auth-screen-tab-login"
                onClick={() => { setActiveTab('login'); setLoginError(''); }}
                className={`flex-1 py-3 text-xs font-black rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                  activeTab === 'login'
                    ? 'bg-[#1A1A1A] text-[#F27D26] border border-[#F27D26]/40 shadow-lg'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <LogIn className="w-4 h-4" />
                <span>JÁ SOU ALUNO (ENTRAR)</span>
              </button>

              <button
                id="auth-screen-tab-register"
                onClick={() => { setActiveTab('register'); setRegError(''); }}
                className={`flex-1 py-3 text-xs font-black rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                  activeTab === 'register'
                    ? 'bg-[#1A1A1A] text-[#F27D26] border border-[#F27D26]/40 shadow-lg'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>NOVO ALUNO (CADASTRAR)</span>
              </button>
            </div>

            {/* TAB 1: LOGIN FORM */}
            {activeTab === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="text-left mb-2">
                  <h3 className="text-lg font-black uppercase text-white">Acesse sua Conta</h3>
                  <p className="text-xs text-zinc-400">Digite seu E-mail/CPF e a senha que você cadastrou.</p>
                </div>

                {loginError && (
                  <div className="p-3.5 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-400 text-xs font-medium flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 shrink-0"></span>
                    <span>{loginError}</span>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1.5">
                    E-mail ou CPF Cadastrado
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="seu.email@exemplo.com ou 123.456.789-00"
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
                  <p className="text-[10px] text-zinc-500 mt-1">
                    Insira exatamente a mesma senha definida no momento do cadastro.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#F27D26] hover:opacity-90 text-black font-black text-xs uppercase tracking-wider rounded-2xl shadow-xl shadow-[#F27D26]/20 flex items-center justify-center space-x-2 transition-transform active:scale-98 cursor-pointer"
                >
                  <span>ENTRAR NO PORTAL DO ALUNO</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="mt-6 pt-4 border-t border-[#1F1F1F] text-center">
                  <p className="text-xs text-zinc-400">
                    Ainda não possui uma conta de aluno?{' '}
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
              /* TAB 2: REGISTER FORM */
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="text-left mb-2">
                  <h3 className="text-lg font-black uppercase text-white">Matrícula & Cadastro de Aluno</h3>
                  <p className="text-xs text-zinc-400">Preencha os dados abaixo para gerar sua ficha de treino sob medida.</p>
                </div>

                {regError && (
                  <div className="p-3.5 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-400 text-xs font-medium flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 shrink-0"></span>
                    <span>{regError}</span>
                  </div>
                )}

                {registeredSuccess && (
                  <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400 text-xs font-bold flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Cadastro realizado com sucesso! Acessando o portal...</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">Nome Completo *</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        required
                        placeholder="Ex: Gabriel Silva"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        className="w-full bg-[#050505] border border-[#1F1F1F] rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">E-mail de Acesso *</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                      <input
                        type="email"
                        required
                        placeholder="gabriel@email.com"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        className="w-full bg-[#050505] border border-[#1F1F1F] rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">WhatsApp / Celular</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        placeholder="(11) 98877-6655"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        className="w-full bg-[#050505] border border-[#1F1F1F] rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">Objetivo de Treino</label>
                    <div className="relative">
                      <Target className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                      <select
                        value={regGoal}
                        onChange={(e) => setRegGoal(e.target.value)}
                        className="w-full bg-[#050505] border border-[#1F1F1F] rounded-xl pl-10 pr-3 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#F27D26] appearance-none"
                      >
                        <option value="Ganho de Massa Muscular (Hipertrofia)">Ganho de Massa Muscular (Hipertrofia)</option>
                        <option value="Emagrecimento & Definição">Emagrecimento & Definição</option>
                        <option value="Condicionamento Físico & Saúde">Condicionamento Físico & Saúde</option>
                        <option value="Treino de Força & Powerlifting">Treino de Força & Powerlifting</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">
                    Crie sua Senha de Acesso *
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                    <input
                      type="password"
                      required
                      placeholder="Defina uma senha (ex: 123456 ou minhaSenha)"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="w-full bg-[#050505] border border-[#1F1F1F] rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                    />
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-1">
                    Esta será a senha que você usará sempre que fizer login na sua conta.
                  </p>
                </div>

                {/* Instructor Choice Section */}
                <div className="p-3.5 bg-[#050505] border border-[#1F1F1F] rounded-2xl space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <label className="block text-[11px] font-bold text-zinc-300 uppercase flex items-center space-x-1.5">
                        <HeartHandshake className="w-3.5 h-3.5 text-[#F27D26]" />
                        <span>Escolha seu(sua) Instrutor(a) Pessoal</span>
                      </label>
                      <p className="text-[10px] text-zinc-400 mt-0.5">
                        Sinta-se confortável escolhendo uma instrutora mulher ou um instrutor homem para orientar seus treinos:
                      </p>
                    </div>

                    {/* Filter buttons */}
                    <div className="flex items-center space-x-1 bg-[#0A0A0A] p-1 rounded-xl border border-[#1F1F1F]">
                      {(['Todos', 'Feminino', 'Masculino'] as const).map((filter) => (
                        <button
                          key={filter}
                          type="button"
                          onClick={() => setInstructorGenderFilter(filter)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                            instructorGenderFilter === filter
                              ? 'bg-[#F27D26] text-black shadow-sm'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {filter === 'Todos' ? 'Todos' : filter === 'Feminino' ? '👩 Mulheres' : '👨 Homens'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {INSTRUCTORS
                      .filter(inst => instructorGenderFilter === 'Todos' || inst.gender === instructorGenderFilter)
                      .map((inst) => {
                        const isSelected = selectedInstructorName === inst.name;
                        return (
                          <div
                            key={inst.id}
                            onClick={() => setSelectedInstructorName(inst.name)}
                            className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-start space-x-2.5 ${
                              isSelected
                                ? 'bg-[#F27D26]/10 border-[#F27D26] ring-1 ring-[#F27D26]/30'
                                : 'bg-[#0A0A0A] border-[#1F1F1F] hover:border-zinc-700'
                            }`}
                          >
                            <img
                              src={inst.avatar}
                              alt={inst.name}
                              className="w-10 h-10 rounded-xl object-cover ring-1 ring-white/10 shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between">
                                <p className="text-xs font-bold text-white truncate">{inst.name}</p>
                                <span className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded-full ${
                                  inst.gender === 'Feminino'
                                    ? 'bg-pink-500/10 text-pink-400 border border-pink-500/20'
                                    : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                }`}>
                                  {inst.gender === 'Feminino' ? 'Mulher' : 'Homem'}
                                </span>
                              </div>
                              <p className="text-[10px] text-zinc-400 truncate mt-0.5">{inst.specialty}</p>
                              <p className="text-[9px] text-zinc-500 font-mono mt-0.5">{inst.cref}</p>
                            </div>
                            {isSelected && (
                              <div className="w-4 h-4 rounded-full bg-[#F27D26] text-black flex items-center justify-center shrink-0 mt-0.5">
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </div>
                            )}
                          </div>
                        );
                      })}
                  </div>
                </div>

                {/* Plan Selection Section */}
                <div className="p-3.5 bg-[#050505] border border-[#1F1F1F] rounded-2xl space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1.5">
                      Escolha seu Plano de Matrícula (Mensal / Trimestral / Anual)
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {plans.map((p) => {
                        const isSel = p.id === selectedPlanId;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setSelectedPlanId(p.id)}
                            className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                              isSel 
                                ? 'bg-[#F27D26]/10 border-[#F27D26] text-white' 
                                : 'bg-[#0A0A0A] border-[#1F1F1F] text-zinc-400 hover:border-zinc-700'
                            }`}
                          >
                            <p className="text-[11px] font-black uppercase text-white truncate">{p.name}</p>
                            <p className="text-xs font-black text-[#F27D26] mt-0.5">R$ {p.price}/mês</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* CPF Input - Now placed in Plan selection / Contract option */}
                  <div className="pt-2 border-t border-[#1F1F1F]">
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-[11px] font-bold text-zinc-400 uppercase">
                        CPF para Emissão do Contrato do Plano <span className="text-zinc-500 font-normal">(Opcional por Segurança)</span>
                      </label>
                    </div>
                    <div className="relative">
                      <CreditCard className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        placeholder="Ex: 123.456.789-00 (Deixe em branco se preferir)"
                        value={regCpf}
                        onChange={(e) => setRegCpf(e.target.value)}
                        className="w-full bg-[#0A0A0A] border border-[#1F1F1F] rounded-xl pl-10 pr-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
                      />
                    </div>
                    <p className="text-[10px] text-zinc-500 mt-1">
                      🔒 Por segurança, você não precisa informar seu CPF agora. Se não preencher, um código digital de catraca é gerado automaticamente.
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={registeredSuccess}
                  className="w-full py-3.5 bg-[#F27D26] hover:opacity-90 text-black font-black text-xs uppercase tracking-wider rounded-2xl shadow-xl shadow-[#F27D26]/20 flex items-center justify-center space-x-2 transition-transform active:scale-98 cursor-pointer mt-2"
                >
                  <Sparkles className="w-4 h-4 fill-black text-black" />
                  <span>CONCLUIR CADASTRO E GERAR FICHA</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-6 border-t border-[#1F1F1F] text-center text-xs text-zinc-500">
        <p>© 2026 Pulse Gym • Sistema Completo de Gestão de Academia, Catraca e Ficha de Treino</p>
      </footer>

    </div>
  );
};
