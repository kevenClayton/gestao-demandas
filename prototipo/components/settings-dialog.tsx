"use client"

import { useState } from "react"
import { Settings, Plus, Trash2, Edit2 } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { Team, ChecklistTemplate } from "@/lib/types"
import { STAGES } from "@/lib/types"

interface SettingsDialogProps {
  teams: Team[]
  checklistTemplates: Record<string, ChecklistTemplate[]>
  onUpdateTeams: (teams: Team[]) => void
  onUpdateChecklistTemplates: (templates: Record<string, ChecklistTemplate[]>) => void
}

export function SettingsDialog({
  teams,
  checklistTemplates,
  onUpdateTeams,
  onUpdateChecklistTemplates,
}: SettingsDialogProps) {
  const [open, setOpen] = useState(false)
  const [newTeamName, setNewTeamName] = useState("")
  const [newTeamColor, setNewTeamColor] = useState("#3b82f6")
  const [editingTeam, setEditingTeam] = useState<Team | null>(null)
  const [selectedStage, setSelectedStage] = useState<string>("descricao")
  const [newChecklistTitle, setNewChecklistTitle] = useState("")

  const handleAddTeam = () => {
    if (!newTeamName.trim()) return

    const newTeam: Team = {
      id: crypto.randomUUID(),
      name: newTeamName,
      color: newTeamColor,
    }

    onUpdateTeams([...teams, newTeam])
    setNewTeamName("")
    setNewTeamColor("#3b82f6")
  }

  const handleUpdateTeam = () => {
    if (!editingTeam || !editingTeam.name.trim()) return

    onUpdateTeams(teams.map((t) => (t.id === editingTeam.id ? editingTeam : t)))
    setEditingTeam(null)
  }

  const handleDeleteTeam = (teamId: string) => {
    if (confirm("Tem certeza que deseja excluir esta equipe?")) {
      onUpdateTeams(teams.filter((t) => t.id !== teamId))
    }
  }

  const handleAddChecklistTemplate = () => {
    if (!newChecklistTitle.trim()) return

    const currentTemplates = checklistTemplates[selectedStage] || []
    const newTemplate: ChecklistTemplate = {
      id: crypto.randomUUID(),
      stage: selectedStage as any,
      title: newChecklistTitle,
      position: currentTemplates.length + 1,
    }

    onUpdateChecklistTemplates({
      ...checklistTemplates,
      [selectedStage]: [...currentTemplates, newTemplate],
    })
    setNewChecklistTitle("")
  }

  const handleDeleteChecklistTemplate = (templateId: string) => {
    const currentTemplates = checklistTemplates[selectedStage] || []
    onUpdateChecklistTemplates({
      ...checklistTemplates,
      [selectedStage]: currentTemplates.filter((t) => t.id !== templateId),
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Configurações do Sistema</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="teams" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="teams">Equipes/Setores</TabsTrigger>
            <TabsTrigger value="checklists">Checklists Padrão</TabsTrigger>
          </TabsList>

          <TabsContent value="teams" className="space-y-4">
            <div className="space-y-4">
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="team-name">Nome da Equipe/Setor</Label>
                  <Input
                    id="team-name"
                    value={newTeamName}
                    onChange={(e) => setNewTeamName(e.target.value)}
                    placeholder="Ex: Marketing, Vendas, TI"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="team-color">Cor</Label>
                  <div className="flex gap-2">
                    <Input
                      id="team-color"
                      type="color"
                      value={newTeamColor}
                      onChange={(e) => setNewTeamColor(e.target.value)}
                      className="h-10 w-20"
                    />
                    <Input value={newTeamColor} onChange={(e) => setNewTeamColor(e.target.value)} />
                  </div>
                </div>
                <Button onClick={handleAddTeam}>
                  <Plus className="mr-2 h-4 w-4" />
                  Adicionar Equipe
                </Button>
              </div>

              <ScrollArea className="h-64 rounded-md border p-4">
                <div className="space-y-2">
                  {teams.map((team) => (
                    <div key={team.id} className="flex items-center justify-between rounded-lg border p-3">
                      {editingTeam?.id === team.id ? (
                        <div className="flex flex-1 gap-2">
                          <Input
                            value={editingTeam.name}
                            onChange={(e) => setEditingTeam({ ...editingTeam, name: e.target.value })}
                          />
                          <Input
                            type="color"
                            value={editingTeam.color}
                            onChange={(e) => setEditingTeam({ ...editingTeam, color: e.target.value })}
                            className="w-20"
                          />
                          <Button size="sm" onClick={handleUpdateTeam}>
                            Salvar
                          </Button>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center gap-2">
                            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: team.color }} />
                            <span className="font-medium">{team.name}</span>
                          </div>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" onClick={() => setEditingTeam(team)}>
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleDeleteTeam(team.id)}>
                              <Trash2 className="h-4 w-4 text-red-600" />
                            </Button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </TabsContent>

          <TabsContent value="checklists" className="space-y-4">
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label>Fase</Label>
                <select
                  value={selectedStage}
                  onChange={(e) => setSelectedStage(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {Object.entries(STAGES).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2">
                <Input
                  value={newChecklistTitle}
                  onChange={(e) => setNewChecklistTitle(e.target.value)}
                  placeholder="Título do item do checklist"
                />
                <Button onClick={handleAddChecklistTemplate}>
                  <Plus className="mr-2 h-4 w-4" />
                  Adicionar
                </Button>
              </div>

              <ScrollArea className="h-64 rounded-md border p-4">
                <div className="space-y-2">
                  {(checklistTemplates[selectedStage] || []).map((template) => (
                    <div key={template.id} className="flex items-center justify-between rounded-lg border p-3">
                      <span>{template.title}</span>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteChecklistTemplate(template.id)}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  ))}
                  {(!checklistTemplates[selectedStage] || checklistTemplates[selectedStage].length === 0) && (
                    <p className="text-center text-sm text-muted-foreground">Nenhum checklist padrão configurado</p>
                  )}
                </div>
              </ScrollArea>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
