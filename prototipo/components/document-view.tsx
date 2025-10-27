"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { RichTextEditor } from "@/components/rich-text-editor"
import { Input } from "@/components/ui/input"
import type { Demand } from "@/lib/types"

interface DocumentViewProps {
  demand: Demand
  onUpdateContent?: (content: string) => void
  onUpdateTitle?: (title: string) => void
}

export function DocumentView({ demand, onUpdateContent, onUpdateTitle }: DocumentViewProps) {
  const [title, setTitle] = useState(demand.title)

  useEffect(() => {
    setTitle(demand.title)
  }, [demand.id, demand.title])

  const handleContentChange = (content: string) => {
    if (onUpdateContent) {
      onUpdateContent(content)
    }
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value
    setTitle(newTitle)
    if (onUpdateTitle) {
      onUpdateTitle(newTitle)
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border bg-card px-6 py-4">
        <Input
          value={title}
          onChange={handleTitleChange}
          className="border-0 bg-transparent text-2xl font-bold focus-visible:ring-0"
          placeholder="Título da demanda..."
        />
      </div>
      <RichTextEditor initialContent={demand.description} onContentChange={handleContentChange} demandId={demand.id} />
    </div>
  )
}
