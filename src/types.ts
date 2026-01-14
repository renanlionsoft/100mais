
export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface PhaseItem {
  age: number;
  label: string;
  image: string;
  bioFocus: string; // Adicionado: Foco biológico daquela idade
  description: string; // Adicionado: Descrição curta de bem-estar
}

export interface PillarItem {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  color: string;
}
