"use client"

import { KanbanBoard } from "@/components/kanban-board"

export default function Home() {
  return (
    <main className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold">Project Management</h1>
        <KanbanBoard />
      </div>
    </main>
  )
}
