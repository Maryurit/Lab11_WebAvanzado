export interface Project {
  id: string;
  title: string;
  description: string;
  status: 'planificado' | 'en-progreso' | 'en-revision' | 'completado';
  progress: number;
  team: number;
  category: string;
  priority: 'baja' | 'media' | 'alta' | 'urgente';
  startDate: Date;
  endDate: Date;
  members: string[];
}

export interface TeamMember {
  id: string;
  userId: string;
  name: string;
  email: string;
  role: string;
  position: string;
  phone: string;
  birthdate: Date;
  projectId: string;
  isActive: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  projectId: string;
  status: 'pendiente' | 'en-progreso' | 'completado';
  priority: 'baja' | 'media' | 'alta' | 'urgente';
  userId: string;
  dateline: Date;
  assignee: string;
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  notifications: boolean;
  language: string;
  timezone: string;
  autoSave: boolean;
}