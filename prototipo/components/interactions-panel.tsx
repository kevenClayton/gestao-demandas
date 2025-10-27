"use client"

import { useState } from "react"
import { Send, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import type { ClientInteraction } from "@/lib/types"
import { formatDistanceToNow } from "date-fns"
import { ptBR } from "date-fns/locale"

interface InteractionsPanelProps {
  interactions: ClientInteraction[]
  onAddInteraction: (message: string, isInternal: boolean) => void
}

export function InteractionsPanel({ interactions, onAddInteraction }: InteractionsPanelProps) {
  const [message, setMessage] = useState("")
  const [isInternal, setIsInternal] = useState(false)

  const handleSend = () => {
    if (message.trim()) {
      onAddInteraction(message, isInternal)
      setMessage("")
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const formatTime = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true, locale: ptBR })
    } catch {
      return "agora"
    }
  }

  return (
    <div className="flex h-full flex-col border-l border-border bg-card">
      {/* Header */}
      <div className="border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-muted-foreground" />
          <h3 className="font-semibold text-foreground">Interações com Cliente</h3>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {interactions.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">Nenhuma interação ainda</p>
          ) : (
            interactions.map((interaction) => (
              <div key={interaction.id} className="flex gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-xs text-primary-foreground">
                    {interaction.user ? getInitials(interaction.user.name) : "??"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {interaction.user?.name || "Usuário Desconhecido"}
                    </span>
                    {interaction.is_internal && (
                      <Badge variant="secondary" className="text-xs">
                        Interno
                      </Badge>
                    )}
                    <span className="text-xs text-muted-foreground">{formatTime(interaction.created_at)}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground">{interaction.message}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="border-t border-border p-4">
        <div className="space-y-2">
          <Textarea
            placeholder="Digite sua mensagem..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleSend()
              }
            }}
            className="min-h-[80px] resize-none"
          />
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isInternal}
                onChange={(e) => setIsInternal(e.target.checked)}
                className="h-4 w-4 rounded border-border"
              />
              <span className="text-sm text-muted-foreground">Mensagem interna</span>
            </label>
            <Button onClick={handleSend} size="sm" disabled={!message.trim()}>
              <Send className="mr-2 h-4 w-4" />
              Enviar
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
