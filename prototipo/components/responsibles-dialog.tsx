"use client"

import { useState } from "react"
import { UserPlus, X } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { User } from "@/lib/types"
import { mockUsers } from "@/lib/mock-data"

interface ResponsiblesDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentResponsibles: User[]
  onUpdateResponsibles: (responsibles: User[]) => void
}

export function ResponsiblesDialog({
  open,
  onOpenChange,
  currentResponsibles,
  onUpdateResponsibles,
}: ResponsiblesDialogProps) {
  const [responsibles, setResponsibles] = useState<User[]>(currentResponsibles)

  const availableUsers = mockUsers.filter((user) => !responsibles.some((r) => r.id === user.id))

  const handleAddResponsible = (user: User) => {
    setResponsibles([...responsibles, user])
  }

  const handleRemoveResponsible = (userId: string) => {
    setResponsibles(responsibles.filter((r) => r.id !== userId))
  }

  const handleSave = () => {
    onUpdateResponsibles(responsibles)
    onOpenChange(false)
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Gerenciar Responsáveis</DialogTitle>
          <DialogDescription>Adicione ou remova responsáveis desta demanda</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Current Responsibles */}
          <div>
            <h3 className="mb-3 text-sm font-medium text-foreground">Responsáveis Atuais</h3>
            <div className="space-y-2">
              {responsibles.length === 0 ? (
                <p className="py-4 text-center text-sm text-muted-foreground">Nenhum responsável atribuído</p>
              ) : (
                responsibles.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between rounded-md border border-border bg-card p-3"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary text-xs text-primary-foreground">
                          {getInitials(user.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-foreground">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => handleRemoveResponsible(user.id)}>
                      <X className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Available Users */}
          {availableUsers.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-medium text-foreground">Adicionar Responsável</h3>
              <ScrollArea className="max-h-[200px]">
                <div className="space-y-2">
                  {availableUsers.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between rounded-md border border-border bg-card p-3"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-secondary text-xs text-secondary-foreground">
                            {getInitials(user.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-foreground">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => handleAddResponsible(user)}>
                        <UserPlus className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}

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
