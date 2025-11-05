"use client"

import { useDroppable } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Plus } from "lucide-react"
import type { Column, Task } from "@/types/kanban"
import { TaskCard } from "./task-card"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"

interface KanbanColumnProps {
  column: Column
  tasks: Task[]
  onAddTask: () => void
  onDeleteTask: (id: string) => void
  onTaskClick: (task: Task) => void
}

export function KanbanColumn({
  column,
  tasks,
  onAddTask,
  onDeleteTask,
  onTaskClick,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  })

  const taskIds = tasks.map((task) => task.id)

  return (
    <div className="flex h-full min-w-[320px] flex-col rounded-lg border bg-muted/40 p-4">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold">{column.title}</h2>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
            {tasks.length}
          </span>
        </div>
        <Button size="icon" variant="ghost" onClick={onAddTask}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div
        ref={setNodeRef}
        className={cn(
          "flex-1 space-y-3 overflow-y-auto rounded-md transition-colors",
          isOver && "bg-primary/5"
        )}
      >
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDeleteTask}
              onClick={onTaskClick}
            />
          ))}
        </SortableContext>
      </div>
    </div>
  )
}
