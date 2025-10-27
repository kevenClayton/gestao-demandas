"use client"

import { useState } from "react"
import { TopBar } from "@/components/top-bar"
import { DemandSidebar } from "@/components/demand-sidebar"
import { StageNavigation } from "@/components/stage-navigation"
import { DocumentHeader } from "@/components/document-header"
import { DocumentView } from "@/components/document-view"
import { InteractionsPanel } from "@/components/interactions-panel"
import { ChecklistDialog } from "@/components/checklist-dialog"
import { ResponsiblesDialog } from "@/components/responsibles-dialog"
import { DeadlinesDialog } from "@/components/deadlines-dialog"
import { mockDemands, mockUsers, mockTeams, defaultChecklistTemplates } from "@/lib/mock-data"
import type { Demand, Checklist, User, ClientInteraction, Team, ChecklistTemplate } from "@/lib/types"

export default function DemandManagementPage() {
  const [demands, setDemands] = useState<Demand[]>(mockDemands)
  const [selectedDemandId, setSelectedDemandId] = useState<string>(mockDemands[0].id)
  const [checklistDialogOpen, setChecklistDialogOpen] = useState(false)
  const [responsiblesDialogOpen, setResponsiblesDialogOpen] = useState(false)
  const [deadlinesDialogOpen, setDeadlinesDialogOpen] = useState(false)
  const [showInteractions, setShowInteractions] = useState(true)
  const [globalSearchQuery, setGlobalSearchQuery] = useState("")
  const [viewingStage, setViewingStage] = useState<string | null>(null)
  const [teams, setTeams] = useState<Team[]>(mockTeams)
  const [checklistTemplates, setChecklistTemplates] =
    useState<Record<string, ChecklistTemplate[]>>(defaultChecklistTemplates)

  const selectedDemand = demands.find((d) => d.id === selectedDemandId)

  if (!selectedDemand) {
    return <div>Demanda não encontrada</div>
  }

  const currentStage = viewingStage || selectedDemand.stage

  const handleStageChange = (stage: Demand["stage"]) => {
    setDemands(
      demands.map((d) => (d.id === selectedDemandId ? { ...d, stage, updated_at: new Date().toISOString() } : d)),
    )
    setViewingStage(null)
  }

  const handleViewStage = (stage: Demand["stage"]) => {
    setViewingStage(stage)
  }

  const getAllChecklists = (): Checklist[] => {
    const allChecklists: Checklist[] = []
    if (selectedDemand.phase_data) {
      Object.values(selectedDemand.phase_data).forEach((phaseData) => {
        allChecklists.push(...phaseData.checklists)
      })
    }
    return allChecklists
  }

  const handleUpdateChecklists = (checklists: Checklist[]) => {
    setDemands(
      demands.map((d) => {
        if (d.id !== selectedDemandId) return d

        const updatedPhaseData = { ...d.phase_data }
        const stageChecklists = checklists.filter((c) => c.stage === currentStage)
        const completedCount = stageChecklists.filter((c) => c.is_completed).length
        const progressPercentage =
          stageChecklists.length > 0 ? Math.round((completedCount / stageChecklists.length) * 100) : 0

        updatedPhaseData[currentStage] = {
          stage: currentStage as any,
          checklists: stageChecklists,
          progress_percentage: progressPercentage,
          deadline: updatedPhaseData[currentStage]?.deadline,
          notes: updatedPhaseData[currentStage]?.notes,
        }

        return {
          ...d,
          phase_data: updatedPhaseData,
        }
      }),
    )
  }

  const handleUpdateResponsibles = (responsibles: User[]) => {
    setDemands(demands.map((d) => (d.id === selectedDemandId ? { ...d, responsibles } : d)))
  }

  const handleUpdateDeadlines = (generalDeadline: string, phaseDeadlines: Record<string, string>) => {
    setDemands(
      demands.map((d) => {
        if (d.id !== selectedDemandId) return d

        const updatedPhaseData = { ...d.phase_data }
        Object.entries(phaseDeadlines).forEach(([stage, deadline]) => {
          if (updatedPhaseData[stage]) {
            updatedPhaseData[stage] = {
              ...updatedPhaseData[stage],
              deadline,
            }
          } else if (deadline) {
            updatedPhaseData[stage] = {
              stage: stage as any,
              checklists: [],
              progress_percentage: 0,
              deadline,
            }
          }
        })

        return {
          ...d,
          general_deadline: generalDeadline,
          phase_data: updatedPhaseData,
        }
      }),
    )
  }

  const handleAddInteraction = (message: string, isInternal: boolean) => {
    const newInteraction: ClientInteraction = {
      id: crypto.randomUUID(),
      demand_id: selectedDemandId,
      user_id: mockUsers[0].id,
      user: mockUsers[0],
      message,
      is_internal: isInternal,
      created_at: new Date().toISOString(),
    }

    setDemands(
      demands.map((d) =>
        d.id === selectedDemandId
          ? {
              ...d,
              interactions: [...(d.interactions || []), newInteraction],
            }
          : d,
      ),
    )
  }

  const handleCreateDemand = () => {
    const newDemand: Demand = {
      id: crypto.randomUUID(),
      title: "Nova Demanda (Rascunho)",
      description: "",
      stage: "descricao",
      priority: "media",
      created_by: mockUsers[0].id,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      responsibles: [mockUsers[0]],
      origin: "sistema",
      priority_order: 1,
      phase_data: {},
    }

    // Inherit default checklists for all stages
    Object.entries(checklistTemplates).forEach(([stage, templates]) => {
      const stageChecklists: Checklist[] = templates.map((template) => ({
        id: crypto.randomUUID(),
        demand_id: newDemand.id,
        stage: template.stage,
        title: template.title,
        is_completed: false,
        position: template.position,
        created_at: new Date().toISOString(),
      }))

      newDemand.phase_data![stage] = {
        stage: stage as any,
        checklists: stageChecklists,
        progress_percentage: 0,
      }
    })

    setDemands([newDemand, ...demands])
    setSelectedDemandId(newDemand.id)
    setViewingStage(null)
  }

  const handleUpdateContent = (content: string) => {
    setDemands(
      demands.map((d) =>
        d.id === selectedDemandId ? { ...d, description: content, updated_at: new Date().toISOString() } : d,
      ),
    )
  }

  const handleUpdateTitle = (title: string) => {
    setDemands(
      demands.map((d) => (d.id === selectedDemandId ? { ...d, title, updated_at: new Date().toISOString() } : d)),
    )
  }

  const handleDeleteDemand = (demandId: string) => {
    if (confirm("Tem certeza que deseja excluir esta demanda?")) {
      setDemands(demands.filter((d) => d.id !== demandId))
      if (selectedDemandId === demandId && demands.length > 1) {
        setSelectedDemandId(demands.find((d) => d.id !== demandId)?.id || "")
      }
    }
  }

  const handleExportDemand = (demandId: string) => {
    const demand = demands.find((d) => d.id === demandId)
    if (demand) {
      const dataStr = JSON.stringify(demand, null, 2)
      const dataBlob = new Blob([dataStr], { type: "application/json" })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement("a")
      link.href = url
      link.download = `demanda-${demand.title.replace(/\s+/g, "-").toLowerCase()}.json`
      link.click()
    }
  }

  const handleViewVersions = (demandId: string) => {
    alert("Funcionalidade de versões em desenvolvimento")
  }

  const handleCompleteDemand = (demandId: string) => {
    if (confirm("Marcar esta demanda como concluída?")) {
      setDemands(
        demands.map((d) =>
          d.id === demandId ? { ...d, stage: "publicado" as const, updated_at: new Date().toISOString() } : d,
        ),
      )
    }
  }

  const handleReorderDemands = (stageKey: string, reorderedDemands: Demand[]) => {
    setDemands(
      demands.map((d) => {
        const reordered = reorderedDemands.find((rd) => rd.id === d.id)
        return reordered || d
      }),
    )
  }

  const filteredDemands = globalSearchQuery
    ? demands.filter(
        (d) =>
          d.title.toLowerCase().includes(globalSearchQuery.toLowerCase()) ||
          d.description?.toLowerCase().includes(globalSearchQuery.toLowerCase()),
      )
    : demands

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <TopBar
        onSearch={setGlobalSearchQuery}
        onCreateDemand={handleCreateDemand}
        teams={teams}
        checklistTemplates={checklistTemplates}
        onUpdateTeams={setTeams}
        onUpdateChecklistTemplates={setChecklistTemplates}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Kanban */}
        <DemandSidebar
          demands={filteredDemands}
          teams={teams}
          selectedDemandId={selectedDemandId}
          onSelectDemand={(id) => {
            setSelectedDemandId(id)
            setViewingStage(null)
          }}
          onDeleteDemand={handleDeleteDemand}
          onExportDemand={handleExportDemand}
          onViewVersions={handleViewVersions}
          onCompleteDemand={handleCompleteDemand}
          onReorderDemands={handleReorderDemands}
        />

        {/* Main Content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Stage Navigation */}
          <StageNavigation
            demand={selectedDemand}
            viewingStage={viewingStage}
            onStageChange={handleStageChange}
            onViewStage={handleViewStage}
          />

          {/* Document Header */}
          <DocumentHeader
            demand={{ ...selectedDemand, stage: currentStage as any }}
            onOpenChecklist={() => setChecklistDialogOpen(true)}
            onOpenResponsibles={() => setResponsiblesDialogOpen(true)}
            onOpenDeadlines={() => setDeadlinesDialogOpen(true)}
          />

          {/* Document Content + Interactions */}
          <div className="flex flex-1 overflow-hidden">
            <div className={`flex-1 overflow-hidden ${showInteractions ? "w-2/3" : "w-full"}`}>
              <DocumentView
                demand={selectedDemand}
                onUpdateContent={handleUpdateContent}
                onUpdateTitle={handleUpdateTitle}
              />
            </div>

            {showInteractions && (
              <div className="w-96">
                <InteractionsPanel
                  interactions={selectedDemand.interactions || []}
                  onAddInteraction={handleAddInteraction}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Dialogs */}
      <ChecklistDialog
        open={checklistDialogOpen}
        onOpenChange={setChecklistDialogOpen}
        checklists={getAllChecklists()}
        currentStage={currentStage}
        onUpdateChecklists={handleUpdateChecklists}
      />

      <ResponsiblesDialog
        open={responsiblesDialogOpen}
        onOpenChange={setResponsiblesDialogOpen}
        currentResponsibles={selectedDemand.responsibles || []}
        onUpdateResponsibles={handleUpdateResponsibles}
      />

      <DeadlinesDialog
        open={deadlinesDialogOpen}
        onOpenChange={setDeadlinesDialogOpen}
        demand={selectedDemand}
        onUpdateDeadlines={handleUpdateDeadlines}
      />
    </div>
  )
}
