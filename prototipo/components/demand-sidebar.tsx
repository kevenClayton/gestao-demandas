"use client"

import type React from "react"

import { useState } from "react"
import {
  Search,
  Users,
  ChevronDown,
  MoreVertical,
  Trash2,
  Download,
  History,
  CheckCircle2,
  GripVertical,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import type { Demand, Team } from "@/lib/types"
import { STAGES } from "@/lib/types"

interface DemandSidebarProps {
  demands: Demand[]
  teams: Team[]
  selectedDemandId?: string
  onSelectDemand: (demandId: string) => void
  onDeleteDemand?: (demandId: string) => void
  onExportDemand?: (demandId: string) => void
  onViewVersions?: (demandId: string) => void
  onCompleteDemand?: (demandId: string) => void
  onReorderDemands?: (stageKey: string, demands: Demand[]) => void
}

export function DemandSidebar({
  demands,
  teams,
  selectedDemandId,
  onSelectDemand,
  onDeleteDemand,
  onExportDemand,
  onViewVersions,
  onCompleteDemand,
  onReorderDemands,
}: DemandSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTeam, setSelectedTeam] = useState<string>("all")
  const [expandedStage, setExpandedStage] = useState<string>("descricao")
  const [draggedDemand, setDraggedDemand] = useState<Demand | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  const filteredDemands = demands.filter((demand) => {
    const matchesSearch = demand.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTeam = selectedTeam === "all" || demand.team_id === selectedTeam
    return matchesSearch && matchesTeam
  })

  const demandsByStage = {
    descricao: filteredDemands
      .filter((d) => d.stage === "descricao")
      .sort((a, b) => (a.priority_order || 0) - (b.priority_order || 0)),
    em_progresso: filteredDemands
      .filter((d) => d.stage === "em_progresso")
      .sort((a, b) => (a.priority_order || 0) - (b.priority_order || 0)),
    a_fazer: filteredDemands
      .filter((d) => d.stage === "a_fazer")
      .sort((a, b) => (a.priority_order || 0) - (b.priority_order || 0)),
    testando: filteredDemands
      .filter((d) => d.stage === "testando")
      .sort((a, b) => (a.priority_order || 0) - (b.priority_order || 0)),
    publicado: filteredDemands
      .filter((d) => d.stage === "publicado")
      .sort((a, b) => (a.priority_order || 0) - (b.priority_order || 0)),
  }

  const toggleStage = (stageKey: string) => {
    setExpandedStage(expandedStage === stageKey ? "" : stageKey)
  }

  const handleAction = (e: React.MouseEvent, action: string, demandId: string) => {
    e.stopPropagation()
    switch (action) {
      case "delete":
        onDeleteDemand?.(demandId)
        break
      case "export":
        onExportDemand?.(demandId)
        break
      case "versions":
        onViewVersions?.(demandId)
        break
      case "complete":
        onCompleteDemand?.(demandId)
        break
    }
  }

  const handleDragStart = (e: React.DragEvent, demand: Demand) => {
    setDraggedDemand(demand)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    setDragOverIndex(index)
  }

  const handleDragEnd = () => {
    setDraggedDemand(null)
    setDragOverIndex(null)
  }

  const handleDrop = (e: React.DragEvent, stageKey: string, targetIndex: number) => {
    e.preventDefault()
    if (!draggedDemand || draggedDemand.stage !== stageKey) return

    const stageDemands = demandsByStage[stageKey as keyof typeof demandsByStage]
    const draggedIndex = stageDemands.findIndex((d) => d.id === draggedDemand.id)

    if (draggedIndex === targetIndex) return

    const reorderedDemands = [...stageDemands]
    reorderedDemands.splice(draggedIndex, 1)
    reorderedDemands.splice(targetIndex, 0, draggedDemand)

    const updatedDemands = reorderedDemands.map((d, idx) => ({
      ...d,
      priority_order: idx + 1,
    }))

    onReorderDemands?.(stageKey, updatedDemands)
    setDraggedDemand(null)
    setDragOverIndex(null)
  }

  return (
    <div className="flex h-full w-80 flex-col bg-gradient-to-b from-slate-50 via-slate-100 to-slate-50">
      {/* Team Selector */}
      <div className="border-b border-slate-200 p-4">
        <div className="mb-2 flex items-center gap-2">
          <Users className="h-4 w-4 text-slate-600" />
          <span className="text-xs font-medium uppercase tracking-wide text-slate-600">Equipe/Setor</span>
        </div>
        <Select value={selectedTeam} onValueChange={setSelectedTeam}>
          <SelectTrigger className="border-slate-300 bg-white text-slate-900 hover:bg-slate-50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as Equipes</SelectItem>
            {teams.map((team) => (
              <SelectItem key={team.id} value={team.id}>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: team.color }} />
                  {team.name}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Search Bar */}
      <div className="border-b border-slate-200 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <Input
            type="text"
            placeholder="Buscar demanda"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-slate-300 bg-white pl-9 text-slate-900 placeholder:text-slate-400 focus-visible:ring-blue-500"
          />
        </div>
      </div>

      {/* Stages - Accordion Style */}
      <ScrollArea className="flex-1">
        <div className="space-y-1 p-2">
          {Object.entries(demandsByStage).map(([stageKey, stageDemands]) => {
            const isExpanded = expandedStage === stageKey
            return (
              <div key={stageKey} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                <button
                  onClick={() => toggleStage(stageKey)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-slate-50"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "h-2 w-2 rounded-full",
                        stageKey === "descricao" && "bg-blue-500",
                        stageKey === "em_progresso" && "bg-orange-500",
                        stageKey === "a_fazer" && "bg-yellow-500",
                        stageKey === "testando" && "bg-purple-500",
                        stageKey === "publicado" && "bg-green-500",
                      )}
                    />
                    <h3 className="text-sm font-medium text-slate-900">{STAGES[stageKey as keyof typeof STAGES]}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-700">
                      {stageDemands.length}
                    </span>
                    <ChevronDown
                      className={cn("h-4 w-4 text-slate-500 transition-transform", isExpanded && "rotate-180")}
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-200 p-2">
                    {stageDemands.length === 0 ? (
                      <p className="px-2 py-4 text-center text-xs text-slate-500">Nenhuma demanda</p>
                    ) : (
                      <div className="space-y-1">
                        {stageDemands.map((demand, index) => {
                          const teamData = teams.find((t) => t.id === demand.team_id)
                          const isDragging = draggedDemand?.id === demand.id
                          const isDropTarget = dragOverIndex === index

                          return (
                            <div
                              key={demand.id}
                              draggable
                              onDragStart={(e) => handleDragStart(e, demand)}
                              onDragOver={(e) => handleDragOver(e, index)}
                              onDragEnd={handleDragEnd}
                              onDrop={(e) => handleDrop(e, stageKey, index)}
                              className={cn(
                                "group relative w-full rounded-md transition-all",
                                "bg-slate-50 hover:bg-slate-100",
                                selectedDemandId === demand.id && "bg-blue-50 ring-2 ring-blue-400 hover:bg-blue-100",
                                isDragging && "opacity-50",
                                isDropTarget && "ring-2 ring-blue-300",
                              )}
                            >
                              <button
                                onClick={() => onSelectDemand(demand.id)}
                                className="w-full px-3 py-2.5 text-left text-sm"
                              >
                                <div className="flex items-start gap-2">
                                  <GripVertical className="mt-1 h-4 w-4 flex-shrink-0 text-slate-400 cursor-grab active:cursor-grabbing" />
                                  {teamData && (
                                    <div
                                      className="mt-1 h-2 w-2 flex-shrink-0 rounded-full"
                                      style={{ backgroundColor: teamData.color }}
                                    />
                                  )}
                                  <div className="min-w-0 flex-1">
                                    <div className="line-clamp-2 font-medium text-slate-900">{demand.title}</div>
                                    {demand.responsibles && demand.responsibles.length > 0 && (
                                      <div className="mt-1 text-xs text-slate-600">
                                        {demand.responsibles.map((r) => r.name).join(", ")}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </button>

                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <button
                                    className="absolute right-2 top-2 rounded p-1 opacity-0 transition-opacity hover:bg-slate-200 group-hover:opacity-100"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <MoreVertical className="h-4 w-4 text-slate-600" />
                                  </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={(e) => handleAction(e as any, "export", demand.id)}>
                                    <Download className="mr-2 h-4 w-4" />
                                    Exportar
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={(e) => handleAction(e as any, "versions", demand.id)}>
                                    <History className="mr-2 h-4 w-4" />
                                    Versões
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={(e) => handleAction(e as any, "complete", demand.id)}>
                                    <CheckCircle2 className="mr-2 h-4 w-4" />
                                    Concluir
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem
                                    onClick={(e) => handleAction(e as any, "delete", demand.id)}
                                    className="text-red-600"
                                  >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Excluir
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </ScrollArea>
    </div>
  )
}
