"use client"

import { CheckSquare, Users, Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Demand } from "@/lib/types"
import { STAGES } from "@/lib/types"

interface DocumentHeaderProps {
  demand: Demand
  onOpenChecklist: () => void
  onOpenResponsibles: () => void
  onOpenDeadlines: () => void
}

export function DocumentHeader({ demand, onOpenChecklist, onOpenResponsibles, onOpenDeadlines }: DocumentHeaderProps) {
  const currentPhaseData = demand.phase_data?.[demand.stage]
  const completedChecklists = currentPhaseData?.checklists?.filter((c) => c.is_completed).length || 0
  const totalChecklists = currentPhaseData?.checklists?.length || 0
  const progressPercentage = currentPhaseData?.progress_percentage || 0

  const formatDeadline = (deadline?: string) => {
    if (!deadline) return "Não definido"
    return new Date(deadline).toLocaleDateString("pt-BR")
  }

  return (
    <div className="border-b border-border bg-card px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left Side - Phase Info */}
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={onOpenChecklist} className="gap-2 bg-transparent">
            <CheckSquare className="h-4 w-4" />
            <span>
              Checklist - {STAGES[demand.stage]} ({completedChecklists}/{totalChecklists})
            </span>
          </Button>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Evolução:</span>
            <Badge variant="secondary" className="font-mono">
              {progressPercentage}%
            </Badge>
          </div>

          <Button variant="outline" size="sm" onClick={onOpenDeadlines} className="gap-2 bg-transparent">
            <Clock className="h-4 w-4" />
            <span>Prazo: {formatDeadline(currentPhaseData?.deadline)}</span>
          </Button>
        </div>

        {/* Right Side - Responsibles and General Deadline */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Prazo Geral:</span>
            <Badge variant="outline">{formatDeadline(demand.general_deadline)}</Badge>
          </div>

          <Button variant="outline" size="sm" onClick={onOpenResponsibles} className="gap-2 bg-transparent">
            <Users className="h-4 w-4" />
            <span>
              Responsável:{" "}
              {demand.responsibles && demand.responsibles.length > 0
                ? demand.responsibles.map((r) => r.name).join(", ")
                : "Não atribuído"}
            </span>
          </Button>
        </div>
      </div>
    </div>
  )
}
