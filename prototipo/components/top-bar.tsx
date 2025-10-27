"use client"

import { useState } from "react"
import { Search, Filter, Plus, LayoutDashboard } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { AdvancedFiltersDialog } from "@/components/advanced-filters-dialog"
import { SettingsDialog } from "@/components/settings-dialog"
import type { Team, ChecklistTemplate } from "@/lib/types"
import Link from "next/link"

interface TopBarProps {
  onSearch: (query: string) => void
  onCreateDemand: () => void
  teams: Team[]
  checklistTemplates: Record<string, ChecklistTemplate[]>
  onUpdateTeams: (teams: Team[]) => void
  onUpdateChecklistTemplates: (templates: Record<string, ChecklistTemplate[]>) => void
}

export function TopBar({
  onSearch,
  onCreateDemand,
  teams,
  checklistTemplates,
  onUpdateTeams,
  onUpdateChecklistTemplates,
}: TopBarProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [filtersOpen, setFiltersOpen] = useState(false)

  const handleSearch = (value: string) => {
    setSearchQuery(value)
    onSearch(value)
  }

  return (
    <div className="flex h-16 items-center gap-4 border-b bg-background px-6">
      {/* Global Search */}
      <div className="relative flex-1 max-w-2xl">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Buscar em todas as demandas..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="pl-9 pr-4"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        <Link href="/dashboard">
          <Button variant="outline" size="sm">
            <LayoutDashboard className="mr-2 h-4 w-4" />
            Dashboard
          </Button>
        </Link>

        <Button variant="outline" size="sm" onClick={() => setFiltersOpen(true)}>
          <Filter className="mr-2 h-4 w-4" />
          Filtros Avançados
        </Button>

        <Button size="sm" onClick={onCreateDemand}>
          <Plus className="mr-2 h-4 w-4" />
          Nova Demanda
        </Button>

        <SettingsDialog
          teams={teams}
          checklistTemplates={checklistTemplates}
          onUpdateTeams={onUpdateTeams}
          onUpdateChecklistTemplates={onUpdateChecklistTemplates}
        />
      </div>

      <AdvancedFiltersDialog open={filtersOpen} onOpenChange={setFiltersOpen} />
    </div>
  )
}
