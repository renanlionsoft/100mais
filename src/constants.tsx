
import React from 'react';
import { BookOpen, Zap, Activity, ShieldCheck, Microscope, BarChart3, Fingerprint, Target, Sparkles, Rocket } from 'lucide-react';
import { PillarItem, PhaseItem, ServiceCardProps } from './types';

export const PILLARS: PillarItem[] = [
  {
    title: "100+ Longevidade",
    subtitle: "Arquitetura do Tempo",
    description: "Mapeamos sua biologia para garantir que o tempo seja seu aliado através de biomarcadores precisos e ciência preventiva.",
    image: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=1200&auto=format&fit=crop",
    color: "bg-accent-500"
  },
  {
    title: "100% Potência",
    subtitle: "Bio-Otimização",
    description: "Identificamos os gargalos celulares e hormonais para máxima capacidade biológica em qualquer década da sua vida.",
    image: "https://images.unsplash.com/photo-1576091160550-2173bdd99802?q=80&w=1200&auto=format&fit=crop",
    color: "bg-blue-500"
  },
  {
    title: "100% Atitude",
    subtitle: "Consciência Ativa",
    description: "Traduzimos conhecimento científico de elite em hábitos inegociáveis. Consciência é a base de toda transformação real.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1200&auto=format&fit=crop",
    color: "bg-secondary-500"
  },
  {
    title: "100 Desculpas",
    subtitle: "Protocolo Zero Falha",
    description: "Saúde é prioridade absoluta. Eliminamos barreiras para que você assuma o controle total do seu futuro biológico.",
    image: "https://images.unsplash.com/photo-1518063311540-06891974afb7?q=80&w=1200&auto=format&fit=crop",
    color: "bg-primary-600"
  }
];

export const AI_FEATURES = [
  {
    title: "Predição Sistêmica",
    desc: "Antecipamos desequilíbrios antes que se tornem sintomas físicos.",
    icon: <Target className="w-6 h-6" />
  },
  {
    title: "Blindagem Preventiva",
    desc: "Intervenções precisas para fortalecer seu sistema imunológico e regenerativo.",
    icon: <ShieldCheck className="w-6 h-6" />
  },
  {
    title: "DNA Personalizado",
    desc: "Protocolos desenhados para a sua assinatura genética única.",
    icon: <Fingerprint className="w-6 h-6" />
  }
];

export const PHASES: PhaseItem[] = [
  { 
    age: 20, 
    label: "Fundação", 
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
    bioFocus: "Reserva Estrutural",
    description: "Otimização metabólica e construção da base muscular e óssea sólida."
  },
  { 
    age: 30, 
    label: "Performance", 
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop",
    bioFocus: "Resiliência Nervosa",
    description: "Equilíbrio entre alta performance e gestão eficiente do stress e cortisol."
  },
  { 
    age: 40, 
    label: "Resiliência", 
    image: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=800&auto=format&fit=crop",
    bioFocus: "Modulação Hormonal",
    description: "Ajuste fino endócrino para manter o vigor e a saúde cardiovascular."
  },
  { 
    age: 50, 
    label: "Otimização", 
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop",
    bioFocus: "Energia Celular",
    description: "Estímulo mitocondrial e prevenção ativa da perda de massa magra."
  },
  { 
    age: 60, 
    label: "Maestria", 
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
    bioFocus: "Saúde Cognitiva",
    description: "Fortalecimento das sinapses e manutenção da agilidade mental plena."
  },
  { 
    age: 70, 
    label: "Vitalidade", 
    image: "https://images.unsplash.com/photo-1532798442725-41036acc7489?q=80&w=800&auto=format&fit=crop",
    bioFocus: "Mobilidade Ativa",
    description: "Autonomia física total através da preservação articular e muscular."
  },
  { 
    age: 80, 
    label: "Plenitude", 
    image: "https://images.unsplash.com/photo-1574630133144-0d853733a25d?q=80&w=800&auto=format&fit=crop",
    bioFocus: "Longevidade Ativa",
    description: "Bem-estar sistêmico e celebração de uma vida com propósito e saúde."
  }
];

export const DELIVERABLES: ServiceCardProps[] = [
  {
    title: "Educação por Década",
    description: "O que seu corpo precisa hoje é diferente do que precisará amanhã. Guiamos cada transição.",
    icon: <BookOpen className="w-8 h-8" />
  },
  {
    title: "Ciência Aplicada",
    description: "Sem achismos. Apenas dados e evidências que realmente sustentam uma vida longa.",
    icon: <Microscope className="w-8 h-8" />
  },
  {
    title: "Mudança de Impacto",
    description: "Transformamos pequenas atitudes presentes em resultados exponenciais no futuro.",
    icon: <Zap className="w-8 h-8" />
  },
  {
    title: "Abordagem 360º",
    description: "Cuidamos da mente, sono, nutrição e vitalidade reprodutiva de forma integrada.",
    icon: <Activity className="w-8 h-8" />
  }
];

export const ACTIONS = [
  { title: "Dashboard Bio-Data", desc: "Sua saúde visualizada como um ativo de alta performance.", icon: <BarChart3 /> },
  { title: "Comunidade 100+", desc: "Troca de experiências com quem compartilha o mesmo propósito.", icon: <Sparkles /> },
  { title: "Talks Imersivos", desc: "Encontros com especialistas que traduzem a ciência da longevidade.", icon: <Rocket /> },
  { title: "Programas de 30 Dias", desc: "Desafios práticos para reconfigurar seus hábitos biológicos.", icon: <Activity /> }
];
