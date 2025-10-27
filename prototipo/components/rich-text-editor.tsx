"use client"

import { useEffect, useRef, useState } from "react"
import { Bold, Italic, List, ListOrdered, Heading1, Heading2, Code, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface RichTextEditorProps {
  initialContent: string
  onContentChange: (content: string) => void
  demandId: string
}

export function RichTextEditor({ initialContent, onContentChange, demandId }: RichTextEditorProps) {
  const [content, setContent] = useState(initialContent)
  const editorRef = useRef<HTMLDivElement>(null)
  const saveTimeoutRef = useRef<NodeJS.Timeout>()
  const [isSaving, setIsSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)

  useEffect(() => {
    if (editorRef.current && !editorRef.current.innerHTML) {
      editorRef.current.innerHTML = initialContent || "<p>Digite aqui...</p>"
    }
  }, [initialContent])

  const handleInput = () => {
    if (editorRef.current) {
      const newContent = editorRef.current.innerHTML
      setContent(newContent)

      // Clear previous timeout
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }

      // Set new timeout for auto-save
      setIsSaving(true)
      saveTimeoutRef.current = setTimeout(() => {
        onContentChange(newContent)
        setIsSaving(false)
        setLastSaved(new Date())
      }, 1000) // Auto-save after 1 second of inactivity
    }
  }

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value)
    editorRef.current?.focus()
  }

  const formatLastSaved = () => {
    if (!lastSaved) return ""
    const now = new Date()
    const diff = Math.floor((now.getTime() - lastSaved.getTime()) / 1000)
    if (diff < 60) return "agora mesmo"
    if (diff < 3600) return `há ${Math.floor(diff / 60)} min`
    return lastSaved.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className="flex h-full flex-col">
      {/* Toolbar */}
      <div className="sticky top-0 z-10 flex items-center gap-1 border-b border-border bg-card px-4 py-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand("bold")}
          className="h-8 w-8 p-0"
          title="Negrito (Ctrl+B)"
        >
          <Bold className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand("italic")}
          className="h-8 w-8 p-0"
          title="Itálico (Ctrl+I)"
        >
          <Italic className="h-4 w-4" />
        </Button>
        <div className="mx-2 h-6 w-px bg-border" />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand("formatBlock", "<h1>")}
          className="h-8 w-8 p-0"
          title="Título 1"
        >
          <Heading1 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand("formatBlock", "<h2>")}
          className="h-8 w-8 p-0"
          title="Título 2"
        >
          <Heading2 className="h-4 w-4" />
        </Button>
        <div className="mx-2 h-6 w-px bg-border" />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand("insertUnorderedList")}
          className="h-8 w-8 p-0"
          title="Lista"
        >
          <List className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand("insertOrderedList")}
          className="h-8 w-8 p-0"
          title="Lista Numerada"
        >
          <ListOrdered className="h-4 w-4" />
        </Button>
        <div className="mx-2 h-6 w-px bg-border" />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand("formatBlock", "<pre>")}
          className="h-8 w-8 p-0"
          title="Código"
        >
          <Code className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => execCommand("formatBlock", "<blockquote>")}
          className="h-8 w-8 p-0"
          title="Citação"
        >
          <Quote className="h-4 w-4" />
        </Button>
        <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
          {isSaving ? (
            <span className="text-blue-600">Salvando...</span>
          ) : lastSaved ? (
            <span>Salvo {formatLastSaved()}</span>
          ) : null}
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-auto bg-document-bg">
        <div className="mx-auto max-w-4xl px-8 py-12">
          <div
            ref={editorRef}
            contentEditable
            onInput={handleInput}
            className={cn(
              "min-h-[600px] outline-none",
              "prose prose-slate max-w-none",
              "prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl",
              "prose-p:leading-relaxed prose-p:text-foreground",
              "prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline",
              "prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm",
              "prose-pre:bg-muted prose-pre:p-4",
              "prose-blockquote:border-l-4 prose-blockquote:border-border prose-blockquote:pl-4 prose-blockquote:italic",
              "prose-ul:list-disc prose-ol:list-decimal",
              "prose-li:text-foreground",
              "prose-strong:font-bold prose-em:italic",
            )}
            suppressContentEditableWarning
          />
        </div>
      </div>
    </div>
  )
}
