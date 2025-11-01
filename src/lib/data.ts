import { Project, TeamMember, Task, AppSettings } from '@/types'

// Datos iniciales
export let projects: Project[] = [
  {
    id: '1',
    title: 'E-commerce Platform',
    description: 'Plataforma de comercio electrónico con Next.js',
    status: 'en-progreso',
    progress: 65,
    team: 5,
    category: 'web',
    priority: 'alta',
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-06-30'),
    members: ['1', '2']
  },
  {
    id: '2',
    title: 'Mobile App',
    description: 'Aplicación móvil con React Native',
    status: 'en-revision',
    progress: 90,
    team: 3,
    category: 'mobile',
    priority: 'media',
    startDate: new Date('2024-02-01'),
    endDate: new Date('2024-05-15'),
    members: ['3']
  }
]

export let teamMembers: TeamMember[] = [
  {
    id: '1',
    userId: 'user1',
    name: 'María García',
    email: 'maria@example.com',
    role: 'Frontend Developer',
    position: 'Senior Developer',
    phone: '+1234567890',
    birthdate: new Date('1990-05-15'),
    projectId: '1',
    isActive: true
  },
  {
    id: '2',
    userId: 'user2',
    name: 'Juan Pérez',
    email: 'juan@example.com',
    role: 'Backend Developer',
    position: 'Mid Developer',
    phone: '+1234567891',
    birthdate: new Date('1992-08-20'),
    projectId: '1',
    isActive: true
  },
  {
    id: '3',
    userId: 'user3',
    name: 'Ana López',
    email: 'ana@example.com',
    role: 'UI/UX Designer',
    position: 'Senior Designer',
    phone: '+1234567892',
    birthdate: new Date('1991-03-10'),
    projectId: '2',
    isActive: true
  }
]

export let tasks: Task[] = [
  {
    id: '1',
    title: 'Implementar autenticación',
    description: 'Sistema de autenticación JWT',
    projectId: '1',
    status: 'en-progreso',
    priority: 'alta',
    userId: '1',
    dateline: new Date('2024-02-15'),
    assignee: 'María García'
  },
  {
    id: '2',
    title: 'Diseñar pantalla de perfil',
    description: 'Diseño UI/UX para pantalla de perfil',
    projectId: '2',
    status: 'pendiente',
    priority: 'media',
    userId: '2',
    dateline: new Date('2024-02-20'),
    assignee: 'Juan Pérez'
  }
]

export let settings: AppSettings = {
  theme: 'light',
  notifications: true,
  language: 'es',
  timezone: 'America/Lima',
  autoSave: true
}

// Funciones CRUD para proyectos - CORREGIDAS
export const addProject = (project: Omit<Project, 'id'>): Project => {
  const newProject: Project = {
    ...project,
    id: Date.now().toString()
  }
  projects.push(newProject)
  return newProject
}

export const updateProject = (id: string, updates: Partial<Project>): Project | null => {
  const index = projects.findIndex(p => p.id === id)
  if (index !== -1) {
    projects[index] = { ...projects[index], ...updates }
    return projects[index]
  }
  return null
}

export const deleteProject = (id: string): void => {
  projects = projects.filter(p => p.id !== id)
}

// Funciones CRUD para miembros del equipo
export const addTeamMember = (member: Omit<TeamMember, 'id'>): TeamMember => {
  const newMember: TeamMember = {
    ...member,
    id: Date.now().toString()
  }
  teamMembers.push(newMember)
  return newMember
}

export const updateTeamMember = (id: string, updates: Partial<TeamMember>): TeamMember | null => {
  const index = teamMembers.findIndex(m => m.id === id)
  if (index !== -1) {
    teamMembers[index] = { ...teamMembers[index], ...updates }
    return teamMembers[index]
  }
  return null
}

export const deleteTeamMember = (id: string): void => {
  teamMembers = teamMembers.filter(m => m.id !== id)
}

// Funciones CRUD para tareas
export const addTask = (task: Omit<Task, 'id'>): Task => {
  const newTask: Task = {
    ...task,
    id: Date.now().toString()
  }
  tasks.push(newTask)
  return newTask
}

export const updateTask = (id: string, updates: Partial<Task>): Task | null => {
  const index = tasks.findIndex(t => t.id === id)
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...updates }
    return tasks[index]
  }
  return null
}

export const deleteTask = (id: string): void => {
  tasks = tasks.filter(t => t.id !== id)
}

// Función para actualizar settings
export const updateSettings = (newSettings: Partial<AppSettings>): AppSettings => {
  settings = { ...settings, ...newSettings }
  return settings
}