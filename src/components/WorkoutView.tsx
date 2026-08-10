import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, 
  Play, 
  CheckCircle, 
  Clock, 
  Plus, 
  Minus, 
  Edit3, 
  Trash2, 
  Sparkles, 
  Flame, 
  TrendingUp, 
  Save, 
  RotateCcw,
  Award,
  ChevronRight,
  Info,
  LogOut,
  UserPlus,
  LogIn,
  UserCheck,
  Brain,
  Wand2,
  Loader2,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { WorkoutRoutine, Exercise, Student, UserRole, WorkoutSessionLog } from '../types';

interface WorkoutViewProps {
  routines: WorkoutRoutine[];
  currentStudent: Student;
  role: UserRole;
  onUpdateRoutine: (updated: WorkoutRoutine) => void;
  onLogWorkoutSession: (session: WorkoutSessionLog) => void;
  sessionLogs: WorkoutSessionLog[];
  isAuthenticated?: boolean;
  onOpenAuthModal?: () => void;
  onLogout?: () => void;
}

export const WorkoutView: React.FC<WorkoutViewProps> = ({
  routines,
  currentStudent,
  role,
  onUpdateRoutine,
  onLogWorkoutSession,
  sessionLogs,
  isAuthenticated = true,
  onOpenAuthModal,
  onLogout
}) => {
  const [activeRoutineId, setActiveRoutineId] = useState<string>(routines[0]?.id || 'rout_a');
  const [isWorkoutActive, setIsWorkoutActive] = useState<boolean>(false);
  const [workoutSeconds, setWorkoutSeconds] = useState<number>(0);
  
  // Rest Timer State
  const [restSeconds, setRestSeconds] = useState<number>(0);
  const [isRestActive, setIsRestActive] = useState<boolean>(false);
  const [activeExerciseForRest, setActiveExerciseForRest] = useState<string>('');

  // Local state for exercise set progress
  const [completedSets, setCompletedSets] = useState<{ [exerciseId: string]: boolean[] }>({});
  const [exerciseWeights, setExerciseWeights] = useState<{ [exerciseId: string]: number }>({});

  // Instructor Edit Modal
  const [editingRoutine, setEditingRoutine] = useState<WorkoutRoutine | null>(null);
  const [showAddExerciseModal, setShowAddExerciseModal] = useState<boolean>(false);
  const [newExName, setNewExName] = useState<string>('');
  const [newExCategory, setNewExCategory] = useState<'Peito' | 'Costas' | 'Pernas' | 'Ombros' | 'Braços' | 'Core' | 'Cardio'>('Peito');
  const [newExSets, setNewExSets] = useState<number>(4);
  const [newExReps, setNewExReps] = useState<string>('10-12');
  const [newExWeight, setNewExWeight] = useState<number>(20);
  const [newExRest, setNewExRest] = useState<number>(60);
  const [newExNotes, setNewExNotes] = useState<string>('');

  // AI Workout Generator State
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);
  const [showAIModal, setShowAIModal] = useState<boolean>(false);
  const [generatedWorkout, setGeneratedWorkout] = useState<(WorkoutRoutine & { instructorNotes?: string }) | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const handleGenerateAIWorkout = async () => {
    setIsGeneratingAI(true);
    setAiError(null);
    setShowAIModal(true);
    setGeneratedWorkout(null);

    try {
      const response = await fetch('/api/generate-ai-workout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: currentStudent.name,
          goal: currentStudent.goal,
          instructorName: currentStudent.instructorName,
          currentRoutines: routines,
          sessionLogs: sessionLogs
        })
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Não foi possível gerar a variação de treino com IA.');
      }

      const newWorkout: WorkoutRoutine & { instructorNotes?: string } = {
        id: `rout_ai_${Date.now()}`,
        letter: data.workout.letter || 'IA',
        title: data.workout.title || 'Treino Especial IA: Variação Desafio',
        targetMuscle: data.workout.targetMuscle || 'Variação Muscular Completa',
        durationMinutes: data.workout.durationMinutes || 45,
        instructorNotes: data.workout.instructorNotes || '',
        exercises: (data.workout.exercises || []).map((ex: any, idx: number) => ({
          id: `ex_ai_${Date.now()}_${idx}`,
          name: ex.name,
          category: ex.category || 'Peito',
          sets: ex.sets || 4,
          reps: ex.reps || '10-12',
          restSeconds: ex.restSeconds || 60,
          weightKg: ex.weightKg || 20,
          notes: ex.notes || ''
        }))
      };

      setGeneratedWorkout(newWorkout);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || 'Ocorreu um erro ao conectar com o serviço de Inteligência Artificial.');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleApplyAIWorkoutToStudent = () => {
    if (!generatedWorkout) return;
    onUpdateRoutine(generatedWorkout);
    setActiveRoutineId(generatedWorkout.id);
    setShowAIModal(false);

    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.4 },
      colors: ['#F27D26', '#a855f7', '#3b82f6', '#ffffff']
    });
  };

  const currentRoutine = routines.find(r => r.id === activeRoutineId) || routines[0];

  // Initialize weights state when routine changes
  useEffect(() => {
    if (currentRoutine) {
      const initialWeights: { [id: string]: number } = {};
      const initialSets: { [id: string]: boolean[] } = {};
      currentRoutine.exercises.forEach(ex => {
        initialWeights[ex.id] = ex.weightKg;
        initialSets[ex.id] = new Array(ex.sets).fill(false);
      });
      setExerciseWeights(initialWeights);
      setCompletedSets(initialSets);
    }
  }, [activeRoutineId, currentRoutine]);

  // Main Workout Session Timer
  useEffect(() => {
    let interval: any = null;
    if (isWorkoutActive) {
      interval = setInterval(() => {
        setWorkoutSeconds(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isWorkoutActive]);

  // Rest Timer Countdown
  useEffect(() => {
    let interval: any = null;
    if (isRestActive && restSeconds > 0) {
      interval = setInterval(() => {
        setRestSeconds(prev => prev - 1);
      }, 1000);
    } else if (restSeconds === 0 && isRestActive) {
      setIsRestActive(false);
    }
    return () => clearInterval(interval);
  }, [isRestActive, restSeconds]);

  const handleStartWorkout = () => {
    setIsWorkoutActive(true);
    setWorkoutSeconds(0);
  };

  const handleToggleSet = (exerciseId: string, setIndex: number, defaultRest: number, exerciseName: string) => {
    setCompletedSets(prev => {
      const currentExSets = [...(prev[exerciseId] || [])];
      const isNowDone = !currentExSets[setIndex];
      currentExSets[setIndex] = isNowDone;

      // If completing a set, auto trigger rest timer
      if (isNowDone) {
        setRestSeconds(defaultRest);
        setIsRestActive(true);
        setActiveExerciseForRest(exerciseName);
      }

      return {
        ...prev,
        [exerciseId]: currentExSets
      };
    });
  };

  const handleAdjustWeight = (exerciseId: string, delta: number) => {
    setExerciseWeights(prev => ({
      ...prev,
      [exerciseId]: Math.max(0, (prev[exerciseId] || 0) + delta)
    }));
  };

  const handleFinishWorkout = () => {
    setIsWorkoutActive(false);
    setIsRestActive(false);

    // Calculate logged sets
    const exercisesLogged = currentRoutine.exercises.map(ex => {
      const doneArray = completedSets[ex.id] || [];
      const doneCount = doneArray.filter(Boolean).length;
      return {
        id: `elog_${Date.now()}_${ex.id}`,
        exerciseId: ex.id,
        exerciseName: ex.name,
        date: new Date().toISOString().split('T')[0],
        setsCompleted: Array.from({ length: doneCount }).map((_, i) => ({
          setNumber: i + 1,
          reps: parseInt(ex.reps) || 10,
          weightKg: exerciseWeights[ex.id] || ex.weightKg
        }))
      };
    });

    const newLog: WorkoutSessionLog = {
      id: `log_${Date.now()}`,
      studentId: currentStudent.id,
      routineId: currentRoutine.id,
      routineTitle: currentRoutine.title,
      date: new Date().toISOString().split('T')[0],
      durationSeconds: workoutSeconds,
      exercisesLogged
    };

    onLogWorkoutSession(newLog);

    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#f97316', '#eab308', '#22c55e', '#ffffff']
    });
  };

  const handleAddExerciseToRoutine = () => {
    if (!newExName || !currentRoutine) return;

    const newEx: Exercise = {
      id: `ex_${Date.now()}`,
      name: newExName,
      category: newExCategory,
      sets: newExSets,
      reps: newExReps,
      restSeconds: newExRest,
      weightKg: newExWeight,
      notes: newExNotes
    };

    const updatedRoutine: WorkoutRoutine = {
      ...currentRoutine,
      exercises: [...currentRoutine.exercises, newEx]
    };

    onUpdateRoutine(updatedRoutine);
    setShowAddExerciseModal(false);
    setNewExName('');
    setNewExNotes('');
  };

  const handleDeleteExercise = (exId: string) => {
    if (!currentRoutine) return;
    const updatedRoutine: WorkoutRoutine = {
      ...currentRoutine,
      exercises: currentRoutine.exercises.filter(e => e.id !== exId)
    };
    onUpdateRoutine(updatedRoutine);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="space-y-6">
      
      {/* Account / Session Quick Status Bar on Home Page */}
      <div className="bg-[#050505] p-3.5 px-5 rounded-2xl border border-[#1F1F1F] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img
              src={currentStudent.avatar}
              alt={currentStudent.name}
              className="w-9 h-9 rounded-xl object-cover ring-2 ring-[#F27D26]/40"
            />
            {isAuthenticated && (
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-[#050505] rounded-full"></span>
            )}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-white text-xs">{currentStudent.name}</span>
              <span className="text-[10px] font-bold px-2 py-0.2 rounded bg-[#F27D26]/10 text-[#F27D26] border border-[#F27D26]/20">
                {currentStudent.planName}
              </span>
            </div>
            <p className="text-[10px] text-zinc-500">
              {isAuthenticated ? `CPF: ${currentStudent.cpf} • Sessão Ativa` : 'Sessão Não Autenticada'}
            </p>
          </div>
        </div>

        {/* Auth Action Buttons */}
        <div className="flex items-center space-x-2">
          {isAuthenticated ? (
            <>
              <button
                id="home-open-auth-btn"
                onClick={onOpenAuthModal}
                className="px-3 py-1.5 bg-[#111111] hover:bg-[#1A1A1A] text-zinc-300 hover:text-white font-bold text-[11px] rounded-xl border border-[#1F1F1F] flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Trocar / Cadastrar Aluno</span>
              </button>
              <button
                id="home-logout-btn"
                onClick={onLogout}
                className="px-3.5 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold text-[11px] rounded-xl border border-red-500/30 flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sair da Conta (Logout)</span>
              </button>
            </>
          ) : (
            <button
              id="home-login-btn"
              onClick={onOpenAuthModal}
              className="px-4 py-2 bg-[#F27D26] hover:opacity-90 text-black font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-[#F27D26]/20 flex items-center space-x-1.5 transition-transform active:scale-98 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Entrar / Cadastrar no App</span>
            </button>
          )}
        </div>
      </div>

      {/* If Unauthenticated or Empty Routines: Show Clean Zero-State Hero Card */}
      {(!isAuthenticated || routines.length === 0) ? (
        <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="w-20 h-20 bg-[#F27D26]/10 text-[#F27D26] rounded-3xl border border-[#F27D26]/30 flex items-center justify-center mx-auto shadow-xl">
            <Dumbbell className="w-10 h-10 transform -rotate-12" />
          </div>
          
          <div className="max-w-lg mx-auto space-y-2">
            <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-[#F27D26]/20 text-[#F27D26] border border-[#F27D26]/30">
              Nenhuma Conta Conectada
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight">
              Sua Ficha de Treino Começa Aqui
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              O sistema está zerado. Faça seu cadastro como aluno na Pulse Gym para gerar sua ficha de treino sob medida, código de catraca e plano ativo instantaneamente!
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onOpenAuthModal}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#F27D26] hover:opacity-90 text-black font-black text-xs uppercase tracking-wider rounded-full shadow-xl shadow-[#F27D26]/20 flex items-center justify-center space-x-2 transition-transform active:scale-95 cursor-pointer"
            >
              <UserPlus className="w-4 h-4 fill-black text-black" />
              <span>CADASTRAR NOVO ALUNO</span>
            </button>
            <button
              onClick={onOpenAuthModal}
              className="w-full sm:w-auto px-6 py-3.5 bg-[#111111] hover:bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider rounded-full border border-[#1F1F1F] flex items-center justify-center space-x-2 transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4 text-[#F27D26]" />
              <span>JA SOU ALUNO (LOGIN)</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Active Workout Banner / Start Bar */}
          <div className="bg-[#0A0A0A] p-6 rounded-3xl border border-[#1F1F1F] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xl">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-[#F27D26] uppercase tracking-widest mb-1">
                <Flame className="w-4 h-4 text-[#F27D26]" />
                <span>Ficha de Treino Personalizada</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight">
                Treino de {currentStudent.name.split(' ')[0]}
              </h1>
              <p className="text-sm text-zinc-400 mt-0.5">
                Instrutor Responsável: <span className="text-white font-semibold">{currentStudent.instructorName}</span> • Objetivo: <span className="text-[#F27D26] font-semibold">{currentStudent.goal}</span>
              </p>
            </div>

            {/* Start / Finish / AI Workout Actions */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <button
                id="generate-ai-workout-btn"
                onClick={handleGenerateAIWorkout}
                className="px-4 py-3.5 bg-gradient-to-r from-purple-950/80 to-[#1F140A] hover:from-purple-900 hover:to-[#2B1B0E] text-[#F27D26] hover:text-white font-black text-xs uppercase tracking-wider rounded-full border border-[#F27D26]/40 shadow-xl flex items-center space-x-2 transition-all active:scale-95 cursor-pointer ring-1 ring-[#F27D26]/30"
                title="Gerar uma nova variação de treino desafiadora com Inteligência Artificial baseada no seu histórico"
              >
                <Sparkles className="w-4 h-4 text-[#F27D26] animate-pulse" />
                <span>Gerar Treino com IA</span>
              </button>

              {!isWorkoutActive ? (
                <button
                  id="start-workout-session-btn"
                  onClick={handleStartWorkout}
                  className="px-6 py-3.5 bg-[#F27D26] hover:opacity-90 text-black font-black text-xs uppercase tracking-wider rounded-full shadow-xl shadow-[#F27D26]/20 flex items-center space-x-2 transition-transform active:scale-95 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-black text-black" />
                  <span>Iniciar Sessão de Treino</span>
                </button>
              ) : (
                <div className="flex items-center space-x-3 bg-[#050505] p-2 rounded-2xl border border-[#F27D26]/40">
                  <div className="px-3 py-1 flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
                    <span className="font-mono font-bold text-white text-base">{formatTime(workoutSeconds)}</span>
                  </div>
                  <button
                    id="finish-workout-session-btn"
                    onClick={handleFinishWorkout}
                    className="px-5 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase rounded-full shadow-lg flex items-center space-x-1.5 cursor-pointer"
                  >
                    <CheckCircle className="w-4 h-4 text-black" />
                    <span>Finalizar Treino</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Routine Tabs Header (A, B, C, D) */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {routines.map((routine) => {
          const isActive = routine.id === activeRoutineId;
          return (
            <button
              key={routine.id}
              onClick={() => setActiveRoutineId(routine.id)}
              className={`px-5 py-3 rounded-2xl font-bold text-xs flex items-center space-x-2.5 whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#1A1A1A] text-[#F27D26] border border-[#F27D26]/40 shadow-lg font-black'
                  : 'bg-[#0A0A0A] text-zinc-500 hover:text-white hover:bg-[#111111] border border-[#1F1F1F]'
              }`}
            >
              <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-black text-xs ${
                isActive ? 'bg-[#F27D26] text-black' : 'bg-zinc-900 text-zinc-400'
              }`}>
                {routine.letter}
              </span>
              <span>{routine.title}</span>
            </button>
          );
        })}
      </div>

      {/* Routine Details Bar */}
      <div className="bg-[#0A0A0A] border border-[#1F1F1F] rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-black text-white uppercase italic tracking-tight">{currentRoutine.title}</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F27D26]/10 text-[#F27D26] border border-[#F27D26]/20 font-bold">
              ~{currentRoutine.durationMinutes} min
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Músculos Alvo: <span className="text-zinc-200">{currentRoutine.targetMuscle}</span>
          </p>
        </div>

        {/* Instructor Edit Action */}
        {role === 'instructor' && (
          <button
            onClick={() => setShowAddExerciseModal(true)}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs rounded-xl border border-zinc-700 flex items-center space-x-1.5 self-start cursor-pointer"
          >
            <Plus className="w-4 h-4 text-orange-400" />
            <span>Adicionar Exercício à Ficha</span>
          </button>
        )}
      </div>

      {/* Floating Rest Timer Modal if active */}
      {isRestActive && (
        <div className="fixed bottom-6 right-6 z-50 bg-zinc-900 border-2 border-orange-500 rounded-2xl p-4 shadow-2xl flex items-center space-x-4 animate-bounce">
          <div className="w-12 h-12 rounded-xl bg-orange-500 text-zinc-950 flex items-center justify-center font-mono font-black text-lg shadow-md">
            {restSeconds}s
          </div>
          <div>
            <p className="text-xs font-bold text-white">Descanso Entre Séries</p>
            <p className="text-[11px] text-orange-400 truncate max-w-[160px]">{activeExerciseForRest}</p>
          </div>
          <div className="flex space-x-1">
            <button
              onClick={() => setRestSeconds(prev => prev + 30)}
              className="px-2 py-1 bg-zinc-800 text-orange-400 text-[10px] font-bold rounded-lg border border-zinc-700 hover:bg-zinc-700"
            >
              +30s
            </button>
            <button
              onClick={() => setIsRestActive(false)}
              className="px-2 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-bold rounded-lg border border-zinc-700 hover:bg-zinc-700"
            >
              Pular
            </button>
          </div>
        </div>
      )}

      {/* Exercises List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentRoutine.exercises.map((exercise, index) => {
          const currentWeight = exerciseWeights[exercise.id] ?? exercise.weightKg;
          const setsDone = completedSets[exercise.id] || new Array(exercise.sets).fill(false);
          const allDone = setsDone.every(Boolean);

          return (
            <div
              key={exercise.id}
              className={`bg-zinc-900 rounded-3xl p-5 border transition-all relative overflow-hidden ${
                allDone
                  ? 'border-emerald-500/40 bg-zinc-900/90 shadow-md shadow-emerald-500/5'
                  : 'border-zinc-800 hover:border-zinc-700'
              }`}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-xl bg-zinc-950 border border-zinc-800 text-orange-400 font-extrabold text-sm flex items-center justify-center shrink-0">
                    {index + 1}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-base font-bold text-white">{exercise.name}</h3>
                      {allDone && (
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      )}
                    </div>
                    <span className="inline-block text-[10px] uppercase font-bold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-full border border-orange-500/20 mt-1">
                      {exercise.category}
                    </span>
                  </div>
                </div>

                {role === 'instructor' && (
                  <button
                    onClick={() => handleDeleteExercise(exercise.id)}
                    className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors"
                    title="Excluir exercício"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Specs Grid: Sets, Reps, Rest */}
              <div className="grid grid-cols-3 gap-2 my-4 bg-zinc-950/80 p-3 rounded-2xl border border-zinc-800/80 text-center text-xs">
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase font-semibold">Séries</p>
                  <p className="font-extrabold text-white mt-0.5">{exercise.sets}x</p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase font-semibold">Reps</p>
                  <p className="font-extrabold text-white mt-0.5">{exercise.reps}</p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase font-semibold">Descanso</p>
                  <p className="font-extrabold text-orange-400 mt-0.5">{exercise.restSeconds}s</p>
                </div>
              </div>

              {/* Weight Adjustment Bar */}
              <div className="flex items-center justify-between bg-zinc-950 p-2.5 rounded-2xl border border-zinc-800 mb-4">
                <span className="text-xs text-zinc-400 font-semibold pl-2">Carga Atual:</span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleAdjustWeight(exercise.id, -2.5)}
                    className="w-7 h-7 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-lg flex items-center justify-center font-bold text-sm cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono font-black text-white text-base min-w-[50px] text-center">
                    {currentWeight} kg
                  </span>
                  <button
                    onClick={() => handleAdjustWeight(exercise.id, 2.5)}
                    className="w-7 h-7 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-lg flex items-center justify-center font-bold text-sm cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Interactive Sets Checklist */}
              <div>
                <p className="text-[11px] text-zinc-400 uppercase font-bold mb-2">Marcar Séries Concluídas:</p>
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: exercise.sets }).map((_, setIdx) => {
                    const isDone = setsDone[setIdx];
                    return (
                      <button
                        key={setIdx}
                        onClick={() => handleToggleSet(exercise.id, setIdx, exercise.restSeconds, exercise.name)}
                        className={`flex-1 min-w-[50px] py-2 px-2 rounded-xl font-bold text-xs flex items-center justify-center space-x-1 transition-all cursor-pointer ${
                          isDone
                            ? 'bg-emerald-500 text-zinc-950 font-black shadow-md shadow-emerald-500/20'
                            : 'bg-zinc-950 hover:bg-zinc-800 text-zinc-400 border border-zinc-800'
                        }`}
                      >
                        <span>Série {setIdx + 1}</span>
                        {isDone && <CheckCircle className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Exercise Notes */}
              {exercise.notes && (
                <div className="mt-3 text-[11px] text-zinc-400 bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800/60 flex items-start space-x-1.5">
                  <Info className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                  <span>{exercise.notes}</span>
                </div>
              )}

            </div>
          );
        })}
      </div>

      {/* Workout Logs History Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 mt-8">
        <h3 className="text-base font-extrabold text-white mb-4 flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-orange-500" />
          <span>Histórico Recente de Treinos Concluídos</span>
        </h3>

        {sessionLogs.length === 0 ? (
          <p className="text-xs text-zinc-500 text-center py-6">Nenhuma sessão finalizada ainda hoje.</p>
        ) : (
          <div className="space-y-3">
            {sessionLogs.map(log => (
              <div key={log.id} className="p-4 bg-zinc-950 rounded-2xl border border-zinc-800 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white">{log.routineTitle}</p>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Data: {log.date} • Duração: {Math.floor(log.durationSeconds / 60)} min
                  </p>
                </div>
                <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs bg-emerald-500/10 px-3 py-1 rounded-xl border border-emerald-500/20">
                  <Award className="w-4 h-4" />
                  <span>Concluído</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )}

      {/* Instructor Add Exercise Modal */}
      {showAddExerciseModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-lg w-full p-6 space-y-4">
            <h3 className="text-lg font-black text-white">Adicionar Exercício ao Treino</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1 font-semibold">Nome do Exercício</label>
                <input
                  type="text"
                  placeholder="Ex: Agachamento Buldôzer"
                  value={newExName}
                  onChange={e => setNewExName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold">Grupo Muscular</label>
                  <select
                    value={newExCategory}
                    onChange={e => setNewExCategory(e.target.value as any)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                  >
                    <option value="Peito">Peito</option>
                    <option value="Costas">Costas</option>
                    <option value="Pernas">Pernas</option>
                    <option value="Ombros">Ombros</option>
                    <option value="Braços">Braços</option>
                    <option value="Core">Core</option>
                    <option value="Cardio">Cardio</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold">Séries</label>
                  <input
                    type="number"
                    value={newExSets}
                    onChange={e => setNewExSets(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold">Repetições</label>
                  <input
                    type="text"
                    value={newExReps}
                    onChange={e => setNewExReps(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold">Carga Inicial (kg)</label>
                  <input
                    type="number"
                    value={newExWeight}
                    onChange={e => setNewExWeight(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 font-semibold">Descanso (s)</label>
                  <input
                    type="number"
                    value={newExRest}
                    onChange={e => setNewExRest(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-semibold">Observações Técnica / Dica do Instrutor</label>
                <textarea
                  placeholder="Ex: Foco na concêntrica explosiva, pausa de 1s..."
                  value={newExNotes}
                  onChange={e => setNewExNotes(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white h-20"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setShowAddExerciseModal(false)}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold text-xs rounded-xl cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleAddExerciseToRoutine}
                className="px-5 py-2 bg-orange-500 hover:bg-orange-400 text-zinc-950 font-bold text-xs rounded-xl shadow-lg cursor-pointer"
              >
                Salvar Exercício
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Workout Generator Modal */}
      {showAIModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0A0A0A] border border-[#2B1B0E] rounded-3xl w-full max-w-2xl p-6 space-y-5 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto scrollbar-thin">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-[#1F1F1F] pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#F27D26] to-purple-600 text-black flex items-center justify-center shadow-lg">
                  <Sparkles className="w-5 h-5 text-black" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-lg font-black text-white uppercase italic tracking-tight">
                      Variação de Treino com IA
                    </h3>
                    <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      Pulse AI Engine
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Análise inteligente baseada em {sessionLogs.length} treinos no histórico e meta "{currentStudent.goal}"
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAIModal(false)}
                className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-900 rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Loading State */}
            {isGeneratingAI && (
              <div className="py-12 text-center space-y-4">
                <div className="relative w-16 h-16 mx-auto">
                  <div className="absolute inset-0 rounded-full border-4 border-[#F27D26]/20 border-t-[#F27D26] animate-spin"></div>
                  <div className="absolute inset-2 rounded-full border-4 border-purple-500/20 border-b-purple-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                  <Brain className="w-6 h-6 text-[#F27D26] absolute inset-0 m-auto animate-pulse" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-white">Criando Nova Variação Desafiadora...</p>
                  <p className="text-xs text-zinc-400 max-w-md mx-auto">
                    A IA está analisando seus dados de cargas, cadências e repetições prévias para sugerir uma rotina que rompa platôs de evolução.
                  </p>
                </div>
              </div>
            )}

            {/* Error State */}
            {aiError && !isGeneratingAI && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-2xl space-y-3 text-center">
                <p className="text-xs font-bold text-red-400">{aiError}</p>
                <button
                  onClick={handleGenerateAIWorkout}
                  className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 text-xs font-bold rounded-xl border border-red-500/40 transition-colors cursor-pointer inline-flex items-center space-x-1.5"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Tentar Novamente</span>
                </button>
              </div>
            )}

            {/* Generated Workout Result Preview */}
            {generatedWorkout && !isGeneratingAI && (
              <div className="space-y-5">
                
                {/* Workout Title & Badge */}
                <div className="bg-[#111111] p-4 rounded-2xl border border-[#F27D26]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F27D26]">
                      {generatedWorkout.letter} • {generatedWorkout.targetMuscle}
                    </span>
                    <h4 className="text-base font-black text-white uppercase italic mt-0.5">
                      {generatedWorkout.title}
                    </h4>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-xl bg-[#F27D26]/10 text-[#F27D26] border border-[#F27D26]/20 self-start sm:self-auto">
                    ~{generatedWorkout.durationMinutes} min estimados
                  </span>
                </div>

                {/* Personal Trainer AI Recommendation Note */}
                {generatedWorkout.instructorNotes && (
                  <div className="p-4 bg-gradient-to-r from-purple-950/30 to-[#140D07] border border-purple-500/20 rounded-2xl space-y-1.5">
                    <div className="flex items-center space-x-2 text-xs font-bold text-purple-300">
                      <Brain className="w-4 h-4 text-purple-400" />
                      <span>Nota do Personal Trainer ({currentStudent.instructorName})</span>
                    </div>
                    <p className="text-xs text-zinc-300 italic leading-relaxed">
                      "{generatedWorkout.instructorNotes}"
                    </p>
                  </div>
                )}

                {/* Exercise List Preview */}
                <div className="space-y-2.5">
                  <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Exercícios Inéditos Sugeridos ({generatedWorkout.exercises.length})
                  </h5>
                  <div className="space-y-2">
                    {generatedWorkout.exercises.map((ex, idx) => (
                      <div
                        key={ex.id || idx}
                        className="p-3 bg-[#050505] border border-[#1F1F1F] rounded-xl flex items-start justify-between gap-3 text-xs"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="w-5 h-5 rounded-md bg-[#1F1F1F] font-bold text-[10px] text-[#F27D26] flex items-center justify-center">
                              {idx + 1}
                            </span>
                            <span className="font-bold text-white text-xs">{ex.name}</span>
                            <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400">
                              {ex.category}
                            </span>
                          </div>
                          {ex.notes && (
                            <p className="text-[11px] text-zinc-400 pl-7">
                              <span className="text-[#F27D26]">Dica técnica:</span> {ex.notes}
                            </p>
                          )}
                        </div>

                        <div className="text-right shrink-0 font-mono text-[11px]">
                          <span className="font-bold text-white">{ex.sets}x {ex.reps}</span>
                          <p className="text-[10px] text-zinc-500">{ex.weightKg}kg • Desc. {ex.restSeconds}s</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-2.5 border-t border-[#1F1F1F]">
                  <button
                    onClick={() => setShowAIModal(false)}
                    className="w-full sm:w-auto px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 font-bold text-xs rounded-xl border border-zinc-800 cursor-pointer"
                  >
                    Descartar
                  </button>
                  <button
                    onClick={handleGenerateAIWorkout}
                    className="w-full sm:w-auto px-4 py-2.5 bg-[#111111] hover:bg-[#1A1A1A] text-zinc-200 font-bold text-xs rounded-xl border border-[#1F1F1F] flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Wand2 className="w-3.5 h-3.5 text-[#F27D26]" />
                    <span>Gerar Outra Variação</span>
                  </button>
                  <button
                    onClick={handleApplyAIWorkoutToStudent}
                    className="w-full sm:w-auto px-6 py-2.5 bg-[#F27D26] hover:opacity-90 text-black font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-[#F27D26]/20 flex items-center justify-center space-x-2 transition-transform active:scale-95 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 fill-black text-black" />
                    <span>ADICIONAR À MINHA FICHA E INICIAR</span>
                  </button>
                </div>

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
