"use client"

import { ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Demand } from "@/lib/types"
import { STAGES, STAGE_ORDER } from "@/lib/types"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface StageNavigationProps {
  demand: Demand
  viewingStage: string | null
  onStageChange: (stage: Demand["stage"]) => void
  onViewStage: (stage: Demand["stage"]) => void
}

export function StageNavigation({ demand, viewingStage, onStageChange, onViewStage }: StageNavigationProps) {
  const [stageDialog, setStageDialog] = useState<{
    open: boolean
    targetStage: Demand["stage"] | null
  }>({
    open: false,
    targetStage: null,
  })

  const currentStageIndex = STAGE_ORDER.indexOf(demand.stage)
  const activeStage = viewingStage || demand.stage

  const canGoBack = currentStageIndex > 0
  const canGoForward = currentStageIndex < STAGE_ORDER.length - 1

  const handlePrevious = () => {
    if (canGoBack) {
      onStageChange(STAGE_ORDER[currentStageIndex - 1])
    }
  }

  const handleNext = () => {
    if (canGoForward) {
      onStageChange(STAGE_ORDER[currentStageIndex + 1])
    }
  }

  const handleStageClick = (stageKey: Demand["stage"]) => {
    if (stageKey === demand.stage) {
      // If clicking current stage, just view it
      onViewStage(stageKey)
      return
    }
    setStageDialog({ open: true, targetStage: stageKey })
  }

  const handleViewOnly = () => {
    if (stageDialog.targetStage) {
      onViewStage(stageDialog.targetStage)
    }
    setStageDialog({ open: false, targetStage: null })
  }

  const handleAdvanceRetreat = () => {
    if (stageDialog.targetStage) {
      onStageChange(stageDialog.targetStage)
    }
    setStageDialog({ open: false, targetStage: null })
  }

  const targetStageIndex = stageDialog.targetStage ? STAGE_ORDER.indexOf(stageDialog.targetStage) : -1
  const isAdvancing = targetStageIndex > currentStageIndex

  return (
    <>
      <div className="border-b border-border bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Stage Progress Bar */}
          <div className="flex flex-1 items-center gap-2">
            {STAGE_ORDER.map((stageKey, index) => {
              const isCurrent = stageKey === demand.stage
              const isViewing = stageKey === activeStage
              const isPast = index < currentStageIndex

              return (
                <div key={stageKey} className="flex items-center">
                  <button
                    onClick={() => handleStageClick(stageKey)}
                    className={cn(
                      "relative rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                      isViewing && "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2",
                      isPast && !isViewing && "bg-muted text-muted-foreground hover:bg-muted/80",
                      !isPast && !isViewing && "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                    )}
                  >
                    {STAGES[stageKey]}
                    {isCurrent && (
                      <Badge className="absolute -right-2 -top-2 h-5 px-1.5 text-xs" variant="default">
                        Atual
                      </Badge>
                    )}
                  </button>
                  {index < STAGE_ORDER.length - 1 && <ChevronRight className="mx-1 h-4 w-4 text-muted-foreground" />}
                </div>
              )
            })}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handlePrevious} disabled={!canGoBack}>
              Retroceder
            </Button>
            <Button size="sm" onClick={handleNext} disabled={!canGoForward}>
              Avançar
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={stageDialog.open} onOpenChange={(open) => setStageDialog({ open, targetStage: null })}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Alterar Fase</DialogTitle>
            <DialogDescription>
              Você deseja apenas visualizar a fase{" "}
              <strong>{stageDialog.targetStage && STAGES[stageDialog.targetStage]}</strong> ou{" "}
              {isAdvancing ? "avançar" : "retroceder"} a demanda para esta fase?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={handleViewOnly}>
              Apenas Visualizar
            </Button>
            <Button onClick={handleAdvanceRetreat}>{isAdvancing ? "Avançar" : "Retroceder"} Fase</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
