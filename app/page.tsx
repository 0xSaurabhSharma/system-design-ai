"use client"

import { useState } from "react"
import { EditorNavbar } from "@/components/editor/editor-navbar"
import { ProjectSidebar } from "@/components/editor/project-sidebar"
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
import { Monitor, Cpu, Network } from "lucide-react"

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <div className="relative min-h-screen bg-bg-base text-text-primary flex flex-col">
      {/* Top Navbar */}
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
      />

      {/* Project Navigation Sidebar */}
      <ProjectSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Workspace Frame */}
      <main className="flex-1 pt-14 flex items-center justify-center relative overflow-hidden bg-[radial-gradient(#1a1a24_1px,transparent_1px)] [background-size:24px_24px]">
        {/* Decorative Grid Mesh & Ambient Light */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-transparent to-transparent pointer-events-none" />
        <div className="absolute -top-[40%] -left-[20%] w-[80%] h-[80%] bg-[radial-gradient(ellipse_at_center,var(--accent-primary-dim),transparent_50%)] pointer-events-none" />
        
        {/* Placeholder Canvas Content */}
        <div className="z-10 flex flex-col items-center gap-6 max-w-md px-6 text-center">
          <div className="flex gap-4 items-center justify-center p-3 bg-bg-surface border border-border-default rounded-2xl shadow-xl">
            <Cpu className="h-6 w-6 text-accent-primary" />
            <Network className="h-6 w-6 text-accent-ai-text" />
            <Monitor className="h-6 w-6 text-state-success" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-text-primary">
              Collaborative System Design Canvas
            </h1>
            <p className="text-sm text-text-muted">
              Toggle the Projects menu on the top-left or try the styled dialog pattern to preview the custom theme components.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="outline"
              onClick={() => setIsSidebarOpen(true)}
              className="rounded-xl border-border-default hover:bg-bg-subtle"
            >
              Open Projects List
            </Button>

            {/* Dialog Demo to Verify Styling */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-xl bg-accent-primary hover:bg-accent-primary/90 text-primary-foreground font-medium shadow-lg shadow-accent-primary-dim">
                  Preview Dialog Pattern
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Dialog Pattern Demo</DialogTitle>
                  <DialogDescription>
                    This modal demonstrates the customized design system styles featuring a rounded-3xl container, backdrop blur, and custom brand borders.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4 text-xs text-text-muted border-t border-b border-border-subtle my-2">
                  <div className="flex justify-between py-1">
                    <span>Border Radius:</span>
                    <span className="font-mono text-text-secondary">rounded-3xl (24px)</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Backdrop:</span>
                    <span className="font-mono text-text-secondary">bg-black/60 + backdrop-blur-md</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Accent Primary:</span>
                    <span className="font-mono text-accent-primary">#00c8d4</span>
                  </div>
                </div>
                <DialogFooter showCloseButton>
                  <Button
                    onClick={() => setIsDialogOpen(false)}
                    className="rounded-xl bg-accent-primary hover:bg-accent-primary/90 text-primary-foreground font-medium"
                  >
                    Confirm Action
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </main>
    </div>
  )
}
