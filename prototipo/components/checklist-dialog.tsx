"use client"

import { useState } from "react"
import { Plus, Trash2, GripVertical } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { Checklist } from "@/lib/types"
import { STAGES } from "@/lib/types"

interface ChecklistDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  checklists: Checklist[]
  currentStage: string
  onUpdateChecklists: (checklists: Checklist[]) => void
}

export function ChecklistDialog({
  open,
  onOpenChange,
  checklists,
  currentStage,
  onUpdateChecklists,
}: ChecklistDialogProps) {
  const [items, setItems] = useState<Checklist[]>(checklists.filter((c) => c.stage === currentStage))
  const [newItemTitle, setNewItemTitle] = useState("")

  const handleAddItem = () => {
    if (newItemTitle.trim()) {
      const newItem: Checklist = {
        id: crypto.randomUUID(),
        demand_id: checklists[0]?.demand_id || "",
        stage: currentStage,
        title: newItemTitle,
        is_completed: false,
        position: items.length + 1,
        created_at: new Date().toISOString(),
      }
      setItems([...items, newItem])
      setNewItemTitle("")
    }
  }

  const handleToggleItem = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              is_completed: !item.is_completed,
              completed_at: !item.is_completed ? new Date().toISOString() : undefined,
            }
          : item,
      ),
    )
  }

  const handleDeleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const handleSave = () => {
    const otherStageChecklists = checklists.filter((c) => c.stage !== currentStage)
    onUpdateChecklists([...otherStageChecklists, ...items])
    onOpenChange(false)
  }

  const completedCount = items.filter((item) => item.is_completed).length

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Checklist - {STAGES[currentStage as keyof typeof STAGES]}</DialogTitle>
          <DialogDescription>
            Gerencie os itens do checklist desta fase. {completedCount} de {items.length} concluídos
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Add New Item */}
          <div className="flex gap-2">
            <Input
              placeholder="Adicionar novo item..."
              value={newItemTitle}
              onChange={(e) => setNewItemTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleAddItem()
                }
              }}
            />
            <Button onClick={handleAddItem} size="icon">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {/* Checklist Items */}
          <ScrollArea className="h-[400px] rounded-md border border-border p-4">
            <div className="space-y-2">
              {items.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  Nenhum item no checklist. Adicione um acima.
                </p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-md border border-border bg-card p-3 transition-colors hover:bg-accent"
                  >
                    <GripVertical className="h-4 w-4 text-muted-foreground" />
                    <Checkbox checked={item.is_completed} onCheckedChange={() => handleToggleItem(item.id)} />
                    <span
                      className={`flex-1 text-sm ${item.is_completed ? "text-muted-foreground line-through" : "text-foreground"}`}
                    >
                      {item.title}
                    </span>
                    <Button variant="ghost" size="icon" onClick={() => handleDeleteItem(item.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>

          {/* Actions */}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSave}>Salvar Alterações</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
