"use client"

import { Button } from "@/components/ui/button"
import { PanelLeftOpen, PanelLeftClose } from "lucide-react"

interface EditorNavbarProps {
  isSidebarOpen: boolean
  onToggleSidebar: () => void
}

export function EditorNavbar({
  isSidebarOpen,
  onToggleSidebar,
}: EditorNavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-14 w-full items-center justify-between border-b border-border-default bg-bg-surface px-4">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? "Close projects sidebar" : "Open projects sidebar"}
          className="text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
        >
          {isSidebarOpen ? (
            <PanelLeftClose className="h-5 w-5" />
          ) : (
            <PanelLeftOpen className="h-5 w-5" />
          )}
        </Button>
        <span className="font-heading text-sm font-semibold tracking-wide bg-gradient-to-r from-accent-primary to-accent-ai bg-clip-text text-transparent">
          GHOST AI
        </span>
      </div>

      {/* Center Section */}
      <div className="flex items-center justify-center">
        <span className="text-xs font-medium tracking-widest text-text-muted uppercase">
          Workspace
        </span>
      </div>

      {/* Right Section - Empty for now */}
      <div className="w-10" />
    </header>
  )
}
