"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Mail,
  MessageSquare,
  FileText,
  MoreHorizontal,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockDemands, mockTeams } from "@/lib/mock-data"
import { STAGES } from "@/lib/types"
import type { Demand } from "@/lib/types"

export default function DashboardPage() {
  const [demands] = useState<Demand[]>(mockDemands)

  // Calculate statistics
  const totalDemands = demands.length
  const demandsByStage = {
    descricao: demands.filter((d) => d.stage === "descricao").length,
    em_progresso: demands.filter((d) => d.stage === "em_progresso").length,
    a_fazer: demands.filter((d) => d.stage === "a_fazer").length,
    testando: demands.filter((d) => d.stage === "testando").length,
    publicado: demands.filter((d) => d.stage === "publicado").length,
  }

  const demandsByPriority = {
    alta: demands.filter((d) => d.priority === "alta").length,
    media: demands.filter((d) => d.priority === "media").length,
    baixa: demands.filter((d) => d.priority === "baixa").length,
  }

  const demandsByOrigin = {
    sistema: demands.filter((d) => d.origin === "sistema").length,
    email: demands.filter((d) => d.origin === "email").length,
    whatsapp: demands.filter((d) => d.origin === "whatsapp").length,
    formulario: demands.filter((d) => d.origin === "formulario").length,
    outros: demands.filter((d) => d.origin === "outros").length,
  }

  const demandsByTeam = mockTeams.map((team) => ({
    team,
    count: demands.filter((d) => d.team_id === team.id).length,
  }))

  const demandsWithDeadline = demands.filter((d) => d.general_deadline)
  const overdueDemandsCount = demandsWithDeadline.filter(
    (d) => d.general_deadline && new Date(d.general_deadline) < new Date(),
  ).length

  const recentDemands = [...demands]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5)

  const originIcons = {
    sistema: <FileText className="h-4 w-4" />,
    email: <Mail className="h-4 w-4" />,
    whatsapp: <MessageSquare className="h-4 w-4" />,
    formulario: <FileText className="h-4 w-4" />,
    outros: <MoreHorizontal className="h-4 w-4" />,
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="border-b bg-white">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold">Dashboard de Demandas</h1>
                <p className="text-sm text-muted-foreground">Visão geral do sistema de gestão</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        {/* Overview Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Demandas</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalDemands}</div>
              <p className="text-xs text-muted-foreground">Todas as demandas no sistema</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Em Progresso</CardTitle>
              <Clock className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{demandsByStage.em_progresso}</div>
              <p className="text-xs text-muted-foreground">Demandas sendo trabalhadas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Concluídas</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{demandsByStage.publicado}</div>
              <p className="text-xs text-muted-foreground">Demandas finalizadas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Atrasadas</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{overdueDemandsCount}</div>
              <p className="text-xs text-muted-foreground">Demandas com prazo vencido</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          {/* Demands by Stage */}
          <Card>
            <CardHeader>
              <CardTitle>Demandas por Fase</CardTitle>
              <CardDescription>Distribuição das demandas nas diferentes fases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(demandsByStage).map(([key, count]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className={`h-3 w-3 rounded-full ${
                          key === "descricao"
                            ? "bg-blue-500"
                            : key === "em_progresso"
                              ? "bg-orange-500"
                              : key === "a_fazer"
                                ? "bg-yellow-500"
                                : key === "testando"
                                  ? "bg-purple-500"
                                  : "bg-green-500"
                        }`}
                      />
                      <span className="text-sm font-medium">{STAGES[key as keyof typeof STAGES]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">{count}</span>
                      <span className="text-xs text-muted-foreground">
                        ({Math.round((count / totalDemands) * 100)}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Demands by Priority */}
          <Card>
            <CardHeader>
              <CardTitle>Demandas por Prioridade</CardTitle>
              <CardDescription>Distribuição por nível de prioridade</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="destructive">Alta</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold">{demandsByPriority.alta}</span>
                    <span className="text-xs text-muted-foreground">
                      ({Math.round((demandsByPriority.alta / totalDemands) * 100)}%)
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="default">Média</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold">{demandsByPriority.media}</span>
                    <span className="text-xs text-muted-foreground">
                      ({Math.round((demandsByPriority.media / totalDemands) * 100)}%)
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Baixa</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold">{demandsByPriority.baixa}</span>
                    <span className="text-xs text-muted-foreground">
                      ({Math.round((demandsByPriority.baixa / totalDemands) * 100)}%)
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          {/* Demands by Origin */}
          <Card>
            <CardHeader>
              <CardTitle>Demandas por Origem</CardTitle>
              <CardDescription>De onde as demandas estão chegando</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(demandsByOrigin).map(([key, count]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {originIcons[key as keyof typeof originIcons]}
                      <span className="text-sm font-medium capitalize">{key}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">{count}</span>
                      <span className="text-xs text-muted-foreground">
                        ({Math.round((count / totalDemands) * 100)}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Demands by Team */}
          <Card>
            <CardHeader>
              <CardTitle>Demandas por Equipe/Setor</CardTitle>
              <CardDescription>Distribuição entre equipes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {demandsByTeam.map(({ team, count }) => (
                  <div key={team.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full" style={{ backgroundColor: team.color }} />
                      <span className="text-sm font-medium">{team.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">{count}</span>
                      <span className="text-xs text-muted-foreground">
                        ({Math.round((count / totalDemands) * 100)}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Demands */}
        <Card>
          <CardHeader>
            <CardTitle>Demandas Recentes</CardTitle>
            <CardDescription>Últimas demandas criadas no sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentDemands.map((demand) => {
                const team = mockTeams.find((t) => t.id === demand.team_id)
                return (
                  <div key={demand.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                    <div className="flex items-center gap-3">
                      {team && <div className="h-2 w-2 rounded-full" style={{ backgroundColor: team.color }} />}
                      <div>
                        <p className="font-medium">{demand.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {STAGES[demand.stage]}
                          </Badge>
                          {demand.origin && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              {originIcons[demand.origin]}
                              <span className="capitalize">{demand.origin}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <Link href={`/?demand=${demand.id}`}>
                      <Button variant="ghost" size="sm">
                        Ver detalhes
                      </Button>
                    </Link>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
