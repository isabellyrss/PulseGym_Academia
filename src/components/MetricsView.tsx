import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  CartesianGrid, 
  LineChart, 
  Line 
} from 'recharts';
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  AlertCircle, 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowUpRight, 
  Activity,
  Flame,
  UserX,
  MessageCircle
} from 'lucide-react';
import { Student, DailyFrequencyData, HourlyAccessData, RevenueData } from '../types';

interface MetricsViewProps {
  students: Student[];
  frequencyData: DailyFrequencyData[];
  hourlyData: HourlyAccessData[];
  revenueData: RevenueData[];
  onSelectStudentForMessage: (student: Student) => void;
}

export const MetricsView: React.FC<MetricsViewProps> = ({
  students,
  frequencyData,
  hourlyData,
  revenueData,
  onSelectStudentForMessage
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBracket, setFilterBracket] = useState<'all' | 'high' | 'medium' | 'risk'>('all');

  // Calculated Stats
  const totalStudents = students.length;
  const activeStudents = students.filter(s => s.planStatus === 'active').length;
  const overdueStudents = students.filter(s => s.planStatus === 'overdue').length;
  const totalCheckinsMonth = students.reduce((sum, s) => sum + s.checkinsThisMonth, 0);
  const avgCheckins = Math.round(totalCheckinsMonth / totalStudents);

  const filteredStudents = students.filter(std => {
    const matchesSearch = std.name.toLowerCase().includes(searchTerm.toLowerCase()) || std.cpf.includes(searchTerm);
    if (!matchesSearch) return false;

    if (filterBracket === 'high') return std.checkinsThisMonth >= 15;
    if (filterBracket === 'medium') return std.checkinsThisMonth >= 8 && std.checkinsThisMonth < 15;
    if (filterBracket === 'risk') return std.checkinsThisMonth < 8;
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-[#0A0A0A] p-6 rounded-3xl border border-[#1F1F1F] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xl">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-[#F27D26] uppercase tracking-widest mb-1">
            <TrendingUp className="w-4 h-4 text-[#F27D26]" />
            <span>Painel do Instrutor & Gestor</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight">
            Métricas Globais & Relatório de Frequência
          </h1>
          <p className="text-sm text-zinc-400 mt-0.5">
            Acompanhe o fluxo de alunos por horário, engajamento nos treinos e taxas de retenção.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-bold bg-[#050505] px-4 py-2.5 rounded-2xl border border-[#1F1F1F] text-[#F27D26]">
          <Activity className="w-4 h-4" />
          <span>Frequência Média: {avgCheckins} treinos/mês</span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-[#1F1F1F]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase">Alunos Ativos</span>
            <div className="w-8 h-8 rounded-xl bg-[#F27D26]/10 text-[#F27D26] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-white mt-2">{activeStudents} <span className="text-xs text-zinc-500 font-normal">/ {totalStudents}</span></p>
          <p className="text-[11px] text-emerald-400 mt-1 flex items-center">
            <ArrowUpRight className="w-3 h-3 mr-0.5" /> +8% em relação ao mês anterior
          </p>
        </div>

        <div className="bg-[#0A0A0A] p-5 rounded-3xl border border-[#1F1F1F]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase">Frequência Semanal</span>
            <div className="w-8 h-8 rounded-xl bg-[#F27D26]/10 text-[#F27D26] flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-white mt-2">1.847 <span className="text-xs text-zinc-500 font-normal">check-ins</span></p>
          <p className="text-[11px] text-emerald-400 mt-1 flex items-center">
            <ArrowUpRight className="w-3 h-3 mr-0.5" /> Pico às 19:00 (100% cap)
          </p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-3xl border border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase">Faturamento Mensal</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-white mt-2">R$ 73.100</p>
          <p className="text-[11px] text-zinc-400 mt-1">
            Mensalidades + R$ 16.200 na Loja
          </p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-3xl border border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase">Alunos em Risco</span>
            <div className="w-8 h-8 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center">
              <UserX className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-red-400 mt-2">{overdueStudents} <span className="text-xs text-zinc-500 font-normal">inadimplentes</span></p>
          <p className="text-[11px] text-zinc-400 mt-1">
            Frequência baixa (&lt;2x/sem)
          </p>
        </div>

      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Weekly Frequency Bar Chart */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-extrabold text-white">Check-ins por Dia da Semana</h3>
              <p className="text-xs text-zinc-400">Média de acessos diários na catraca principal</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={frequencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="day" stroke="#a1a1aa" fontSize={12} tickLine={false} />
                <YAxis stroke="#a1a1aa" fontSize={12} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#3f3f46', borderRadius: '12px', color: '#fff' }}
                  cursor={{ fill: 'rgba(249, 115, 22, 0.1)' }}
                />
                <Bar dataKey="checkins" fill="#f97316" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hourly Access Heatmap / Peak Hours Chart */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-extrabold text-white">Horários de Pico da Academia</h3>
              <p className="text-xs text-zinc-400">Ocupação relativa das 06:00 às 21:00</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyData}>
                <defs>
                  <linearGradient id="colorOccupancy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="hour" stroke="#a1a1aa" fontSize={11} tickLine={false} />
                <YAxis stroke="#a1a1aa" fontSize={11} tickLine={false} unit="%" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#3f3f46', borderRadius: '12px', color: '#fff' }}
                />
                <Area type="monotone" dataKey="occupancy" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorOccupancy)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Revenue Evolution Chart */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-extrabold text-white">Evolução do Faturamento (R$)</h3>
            <p className="text-xs text-zinc-400">Comparativo Mensalidades vs Vendas na Loja</p>
          </div>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="month" stroke="#a1a1aa" fontSize={12} tickLine={false} />
              <YAxis stroke="#a1a1aa" fontSize={12} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', borderColor: '#3f3f46', borderRadius: '12px', color: '#fff' }}
              />
              <Bar dataKey="mensalidades" name="Mensalidades" fill="#f97316" radius={[4, 4, 0, 0]} />
              <Bar dataKey="loja" name="Loja da Academia" fill="#38bdf8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Attendance Table (Relatório de Frequência por Aluno) */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-extrabold text-white">Relatório Detalhado de Frequência dos Alunos</h2>
            <p className="text-xs text-zinc-400">Identifique alunos assíduos e evite o cancelamento antecipado de matrículas.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            {/* Search Box */}
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Buscar aluno por nome..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              />
            </div>

            {/* Filter Brackets */}
            <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800 text-xs">
              <button
                onClick={() => setFilterBracket('all')}
                className={`px-3 py-1 rounded-lg font-bold ${filterBracket === 'all' ? 'bg-zinc-800 text-orange-400' : 'text-zinc-400'}`}
              >
                Todos
              </button>
              <button
                onClick={() => setFilterBracket('high')}
                className={`px-3 py-1 rounded-lg font-bold ${filterBracket === 'high' ? 'bg-zinc-800 text-emerald-400' : 'text-zinc-400'}`}
              >
                Alta (15+)
              </button>
              <button
                onClick={() => setFilterBracket('medium')}
                className={`px-3 py-1 rounded-lg font-bold ${filterBracket === 'medium' ? 'bg-zinc-800 text-amber-400' : 'text-zinc-400'}`}
              >
                Média (8-14)
              </button>
              <button
                onClick={() => setFilterBracket('risk')}
                className={`px-3 py-1 rounded-lg font-bold ${filterBracket === 'risk' ? 'bg-zinc-800 text-red-400' : 'text-zinc-400'}`}
              >
                Em Risco (&lt;8)
              </button>
            </div>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-400 uppercase font-bold text-[10px] tracking-wider">
                <th className="py-3 px-3">Aluno</th>
                <th className="py-3 px-3">Plano</th>
                <th className="py-3 px-3">Check-ins Mês</th>
                <th className="py-3 px-3">Sequência</th>
                <th className="py-3 px-3">Último Check-In</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredStudents.map(student => (
                <tr key={student.id} className="hover:bg-zinc-950/60 transition-colors">
                  <td className="py-3 px-3">
                    <div className="flex items-center space-x-3">
                      <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-xl object-cover" />
                      <div>
                        <p className="font-bold text-white">{student.name}</p>
                        <p className="text-[10px] text-zinc-500">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 font-medium text-orange-400">{student.planName}</td>
                  <td className="py-3 px-3 font-bold text-white">{student.checkinsThisMonth} dias</td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center space-x-1 text-orange-400 font-bold">
                      <Flame className="w-3.5 h-3.5" />
                      <span>{student.streakDays}d</span>
                    </span>
                  </td>
                  <td className="py-3 px-3 text-zinc-400">{student.lastCheckIn || 'N/A'}</td>
                  <td className="py-3 px-3">
                    {student.planStatus === 'active' && (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full">
                        Ativo
                      </span>
                    )}
                    {student.planStatus === 'pending' && (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-full">
                        Vence Breve
                      </span>
                    )}
                    {student.planStatus === 'overdue' && (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-red-500/10 text-red-400 border border-red-500/30 rounded-full">
                        Vencido
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => onSelectStudentForMessage(student)}
                      className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-orange-400 rounded-lg transition-colors cursor-pointer"
                      title="Enviar mensagem / incentivo"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
