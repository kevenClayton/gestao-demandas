"use client"

import { useState } from "react"
import { Calendar } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Demand } from "@/lib/types"
import { STAGES } from "@/lib/types"

interface DeadlinesDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  demand: Demand
  onUpdateDeadlines: (generalDeadline: string, phaseDeadlines: Record<string, string>) => void
}

export function DeadlinesDialog({ open, onOpenChange, demand, onUpdateDeadlines }: DeadlinesDialogProps) {
  const [generalDeadline, setGeneralDeadline] = useState(demand.general_deadline || "")
  const [phaseDeadlines, setPhaseDeadlines] = useState<Record<string, string>>(() => {
    const deadlines: Record<string, string> = {}
    Object.keys(STAGES).forEach((stage) => {
      deadlines[stage] = demand.phase_data?.[stage]?.deadline || ""
    })
    return deadlines
  })

  const handleSave = () => {
    onUpdateDeadlines(generalDeadline, phaseDeadlines)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Gerenciar Prazos</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* General Deadline */}
          <div className="space-y-2">
            <Label htmlFor="general-deadline" className="text-base font-semibold">
              Prazo Geral da Demanda
            </Label>
            <Input
              id="general-deadline"
              type="date"
              value={generalDeadline}
              onChange={(e) => setGeneralDeadline(e.target.value)}
            />
          </div>

          {/* Phase Deadlines */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Prazos por Fase</Label>
            <div className="space-y-3">
              {Object.entries(STAGES).map(([stageKey, stageName]) => (
                <div key={stageKey} className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor={`deadline-${stageKey}`} className="w-32">
                    {stageName}
                  </Label>
                  <Input
                    id={`deadline-${stageKey}`}
                    type="date"
                    value={phaseDeadlines[stageKey] || ""}
                    onChange={(e) =>
                      setPhaseDeadlines((prev) => ({
                        ...prev,
                        [stageKey]: e.target.value,
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSave}>Salvar Prazos</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
