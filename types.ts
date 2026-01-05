
export enum ProjectStatus {
  CONCLUIDO = 'concluído',
  EM_ANDAMENTO = 'em andamento',
  PARADO = 'parado',
  DESISTIDO = 'desistido',
  DEPENDE_DE = 'depende de',
  ARQUIVADO = 'arquivado'
}

export interface SubItem {
  id: string;
  label: string;
  done: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  responsible: string;
  department: string;
  date: string;
  status: ProjectStatus;
  subItems: SubItem[];
  justification?: string;
}

export interface OKR {
  id: string;
  strategy: string;
  responsible: string;
  status: 'ativo' | 'concluído' | 'arquivado';
  keyResults: SubItem[];
}

export interface SwotMatrix {
  id: string;
  title: string;
  date: string;
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
  archived: boolean;
}

export interface TerritoryDemand {
  id: string;
  title: string;
  lat: number;
  lng: number;
  critical: boolean;
  status: string;
}

export interface Decision {
  id: string;
  date: string;
  description: string;
  agreements: string;
  responsible: string;
}

export interface DepartmentKanban {
  id: string;
  name: string;
  status: string;
  notes: string;
}
