"use client"

import { Bold, Italic, List, ListOrdered, Quote, Code, Heading1, Heading2, Link as LinkIcon, Image as ImageIcon } from "lucide-react"
import { Button } from "@/ui/button"
import { cn } from "@/lib/utils"

interface ToolbarProps {
    onInsert: (prefix: string, suffix?: string) => void
    disabled?: boolean
}

export function EditorToolbar({ onInsert, disabled }: ToolbarProps) {
    return (
        <div className="flex flex-wrap items-center gap-1 border-b p-2 bg-muted/20">
            <Button type="button" variant="ghost" size="sm" onClick={() => onInsert("**", "**")} disabled={disabled}>
                <Bold className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => onInsert("*", "*")} disabled={disabled}>
                <Italic className="h-4 w-4" />
            </Button>
            <div className="w-px h-4 bg-border mx-1" />
            <Button type="button" variant="ghost" size="sm" onClick={() => onInsert("# ")} disabled={disabled}>
                <Heading1 className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => onInsert("## ")} disabled={disabled}>
                <Heading2 className="h-4 w-4" />
            </Button>
            <div className="w-px h-4 bg-border mx-1" />
            <Button type="button" variant="ghost" size="sm" onClick={() => onInsert("- ")} disabled={disabled}>
                <List className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => onInsert("1. ")} disabled={disabled}>
                <ListOrdered className="h-4 w-4" />
            </Button>
            <div className="w-px h-4 bg-border mx-1" />
            <Button type="button" variant="ghost" size="sm" onClick={() => onInsert("> ")} disabled={disabled}>
                <Quote className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => onInsert("```\n", "\n```")} disabled={disabled}>
                <Code className="h-4 w-4" />
            </Button>
            <div className="w-px h-4 bg-border mx-1" />
            <Button type="button" variant="ghost" size="sm" onClick={() => onInsert("[", "](url)")} disabled={disabled}>
                <LinkIcon className="h-4 w-4" />
            </Button>
            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                    const url = window.prompt("Enter Image URL:");
                    if (url) onInsert(`![alt text](${url})`);
                }}
                disabled={disabled}
            >
                <ImageIcon className="h-4 w-4" />
            </Button>
        </div>
    )
}
