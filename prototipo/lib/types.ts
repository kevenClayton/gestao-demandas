export interface User {
  id: string
  name: string
  email: string
  avatar_url?: string
  created_at: string
}

export interface PhaseData {
  stage: "descricao" | "em_progresso" | "a_fazer" | "testando" | "publicado"
  checklists: Checklist[]
  progress_percentage: number
  deadline?: string
  notes?: string
}

export interface Demand {
  id: string
  title: string
  description?: string
  stage: "descricao" | "em_progresso" | "a_fazer" | "testando" | "publicado"
  priority: "baixa" | "media" | "alta"
  created_by: string
  created_at: string
  updated_at: string
  team_id?: string
  responsibles?: User[]
  phase_data?: Record<string, PhaseData>
  general_deadline?: string
  interactions?: ClientInteraction[]
  origin?: "sistema" | "email" | "whatsapp" | "formulario" | "outros"
  priority_order?: number
}

export interface Checklist {
  id: string
  demand_id: string
  stage: string
  title: string
  is_completed: boolean
  position: number
  created_at: string
  completed_at?: string
}

export interface ClientInteraction {
  id: string
  demand_id: string
  user_id: string
  user?: User
  message: string
  is_internal: boolean
  created_at: string
}

export interface Team {
  id: string
  name: string
  color: string
}

export interface ChecklistTemplate {
  id: string
  stage: "descricao" | "em_progresso" | "a_fazer" | "testando" | "publicado"
  title: string
  position: number
}

export const STAGES = {
  descricao: "Descrição",
  em_progresso: "Em Progresso",
  a_fazer: "A Fazer",
  testando: "Testando",
  publicado: "Publicado",
} as const

export const STAGE_ORDER = ["descricao", "em_progresso", "a_fazer", "testando", "publicado"] as const

export const STAGE_COLORS = {
  descricao: "#3b82f6",
  em_progresso: "#f59e0b",
  a_fazer: "#eab308",
  testando: "#a855f7",
  publicado: "#10b981",
} as const
