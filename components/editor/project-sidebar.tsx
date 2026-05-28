"use client"

import * as React from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { X, Folder, Users, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProjectSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  // Prevent body scroll when sidebar is open (optional, but premium UX)
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-opacity duration-300 ease-in-out",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Floating Sidebar Panel */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-full w-80 flex-col border-r border-border-default bg-bg-surface transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex h-14 items-center justify-between border-b border-border-default px-4">
          <h2 className="font-heading text-base font-semibold text-text-primary">
            Projects
          </h2>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label="Close sidebar"
            className="text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Tabs Area */}
        <Tabs
          defaultValue="my-projects"
          className="flex flex-1 flex-col gap-4 overflow-hidden p-4"
        >
          <TabsList className="grid w-full grid-cols-2 rounded-xl border border-border-default bg-bg-elevated p-1">
            <TabsTrigger value="my-projects" className="rounded-lg">
              My Projects
            </TabsTrigger>
            <TabsTrigger value="shared" className="rounded-lg">
              Shared
            </TabsTrigger>
          </TabsList>

          {/* My Projects Tab Content */}
          <TabsContent
            value="my-projects"
            className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-border-default bg-bg-base/30 p-6 text-center outline-none"
          >
            <Folder className="h-8 w-8 text-text-muted stroke-[1.5]" />
            <h3 className="mt-3 text-sm font-medium text-text-primary">
              No projects yet
            </h3>
            <p className="mt-1 text-xs text-text-muted max-w-[200px]">
              Create a new project using the button below to get started.
            </p>
          </TabsContent>

          {/* Shared Tab Content */}
          <TabsContent
            value="shared"
            className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-border-default bg-bg-base/30 p-6 text-center outline-none"
          >
            <Users className="h-8 w-8 text-text-muted stroke-[1.5]" />
            <h3 className="mt-3 text-sm font-medium text-text-primary">
              No shared projects
            </h3>
            <p className="mt-1 text-xs text-text-muted max-w-[200px]">
              Projects shared with you by other collaborators will appear here.
            </p>
          </TabsContent>
        </Tabs>

        {/* Bottom Button Action */}
        <div className="border-t border-border-default bg-bg-surface/50 p-4">
          <Button className="w-full gap-2 rounded-xl" size="lg">
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </div>
      </aside>
    </>
  )
}
