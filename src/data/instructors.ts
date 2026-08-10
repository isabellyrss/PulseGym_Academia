export interface InstructorOption {
  id: string;
  name: string;
  gender: 'Feminino' | 'Masculino';
  roleTitle: string;
  avatar: string;
  specialty: string;
  cref: string;
  bio: string;
}

export const INSTRUCTORS: InstructorOption[] = [
  {
    id: 'inst_camila',
    name: 'Instrutora Camila Rocha',
    gender: 'Feminino',
    roleTitle: 'Instrutora & Personal Trainer',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    specialty: 'Hipertrofia Feminina, Glúteos & Definição',
    cref: 'CREF 049821-G/SP',
    bio: 'Acompanhamento acolhedor e focado em resultados rápidos de hipertrofia e definição.'
  },
  {
    id: 'inst_fernanda',
    name: 'Instrutora Fernanda Lima',
    gender: 'Feminino',
    roleTitle: 'Instrutora & Nutricionista Esportiva',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    specialty: 'Emagrecimento, Funcional & Postura',
    cref: 'CREF 051204-G/SP',
    bio: 'Treino funcional de alta intensidade focado em perda de gordura e condicionamento.'
  },
  {
    id: 'inst_carlos',
    name: 'Instrutor Carlos Eduardo',
    gender: 'Masculino',
    roleTitle: 'Instrutor Chefe & Personal Trainer',
    avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=300&q=80',
    specialty: 'Hipertrofia, Treino de Força & Biomecânica',
    cref: 'CREF 038291-G/SP',
    bio: 'Focado em ganho bruto de força, execução correta dos movimentos e hipertrofia.'
  },
  {
    id: 'inst_lucas',
    name: 'Instrutor Lucas Mendes',
    gender: 'Masculino',
    roleTitle: 'Instrutor & Preparador Físico',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    specialty: 'Condicionamento Físico & Cross Training',
    cref: 'CREF 042918-G/SP',
    bio: 'Treinamento dinâmico para resistência, queima calórica e mobilidade.'
  }
];
