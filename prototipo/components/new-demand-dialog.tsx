"use client"

import type React from "react"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Demand } from "@/lib/types"
import { STAGES } from "@/lib/types"

interface NewDemandDialogProps {
  onCreateDemand: (demand: Omit<Demand, "id" | "created_at" | "updated_at">) => void
  trigger?: React.ReactNode
}

export function NewDemandDialog({ onCreateDemand, trigger }: NewDemandDialogProps) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [stage, setStage] = useState<Demand["stage"]>("descricao")
  const [priority, setPriority] = useState<Demand["priority"]>("media")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim() || !description.trim()) {
      return
    }

    onCreateDemand({
      title: title.trim(),
      description: description.trim(),
      stage,
      priority,
      created_by: "550e8400-e29b-41d4-a716-446655440001",
      responsibles: [],
      checklists: [],
      interactions: [],
    })

    // Reset form
    setTitle("")
    setDescription("")
    setStage("descricao")
    setPriority("media")
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="w-full bg-sidebar-stage-bg text-sidebar-text hover:bg-demand-item-bg">
            <Plus className="mr-2 h-4 w-4" />
            Nova Demanda
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Criar Nova Demanda</DialogTitle>
            <DialogDescription>Preencha as informações para criar uma nova demanda no sistema.</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Título da Demanda</Label>
              <Input
                id="title"
                placeholder="Ex: Documentação Técnica - API de Cupons"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                placeholder="Descreva os detalhes da demanda..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[150px]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="stage">Etapa Inicial</Label>
                <Select value={stage} onValueChange={(value) => setStage(value as Demand["stage"])}>
                  <SelectTrigger id="stage">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(STAGES).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Prioridade</Label>
                <Select value={priority} onValueChange={(value) => setPriority(value as Demand["priority"])}>
                  <SelectTrigger id="priority">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="baixa">Baixa</SelectItem>
                    <SelectItem value="media">Média</SelectItem>
                    <SelectItem value="alta">Alta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Criar Demanda</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
