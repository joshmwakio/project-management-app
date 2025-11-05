"use client"

import { useState } from "react"
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core"
import { arrayMove } from "@dnd-kit/sortable"
import { useKanban } from "@/hooks/use-kanban"
import { KanbanColumn } from "./kanban-column"
import { TaskCard } from "./task-card"
import { AddTaskDialog } from "./add-task-dialog"
import { TaskDetailsDialog } from "./task-details-dialog"
import type { Task } from "@/types/kanban"

export function KanbanBoard() {
  const {
    board,
    isLoaded,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
  } = useKanban()

  const [activeTask, setActiveTask] = useState<Task | null>(null)
  const [addTaskDialog, setAddTaskDialog] = useState<{
    open: boolean
    columnId: string
    columnTitle: string
  }>({ open: false, columnId: "", columnTitle: "" })
  const [editTaskDialog, setEditTaskDialog] = useState<{
    open: boolean
    task: Task | null
  }>({ open: false, task: null })

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    const task = board.tasks.find((t) => t.id === event.active.id)
    if (task) {
      setActiveTask(task)
    }
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    if (!over) return

    const activeId = active.id
    const overId = over.id

    if (activeId === overId) return

    const activeTask = board.tasks.find((t) => t.id === activeId)
    if (!activeTask) return

    const overTask = board.tasks.find((t) => t.id === overId)
    const overColumn = board.columns.find((c) => c.id === overId)

    // Dropping over another task
    if (overTask) {
      const activeIndex = board.tasks.findIndex((t) => t.id === activeId)
      const overIndex = board.tasks.findIndex((t) => t.id === overId)

      if (activeTask.columnId !== overTask.columnId) {
        moveTask(String(activeId), overTask.columnId, overTask.order)
      } else {
        const sortedTasks = arrayMove(
          board.tasks.filter((t) => t.columnId === activeTask.columnId),
          activeIndex,
          overIndex
        )
        sortedTasks.forEach((task, index) => {
          if (task.order !== index) {
            updateTask(task.id, { order: index })
          }
        })
      }
    }
    // Dropping over a column
    else if (overColumn) {
      const tasksInColumn = board.tasks.filter(
        (t) => t.columnId === overColumn.id
      )
      moveTask(String(activeId), overColumn.id, tasksInColumn.length)
    }
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTask(null)
  }

  const handleAddTask = (columnId: string, columnTitle: string) => {
    setAddTaskDialog({ open: true, columnId, columnTitle })
  }

  const handleCreateTask = (title: string, description: string) => {
    addTask(addTaskDialog.columnId, title, description)
  }

  const handleTaskClick = (task: Task) => {
    setEditTaskDialog({ open: true, task })
  }

  const handleUpdateTask = (taskId: string, title: string, description: string) => {
    updateTask(taskId, { title, description })
  }

  if (!isLoaded) {
    return (
      <div className="flex h-[600px] items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  return (
    <>
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-6 overflow-x-auto pb-4">
          {board.columns
            .sort((a, b) => a.order - b.order)
            .map((column) => {
              const columnTasks = board.tasks
                .filter((task) => task.columnId === column.id)
                .sort((a, b) => a.order - b.order)

              return (
                <KanbanColumn
                  key={column.id}
                  column={column}
                  tasks={columnTasks}
                  onAddTask={() => handleAddTask(column.id, column.title)}
                  onDeleteTask={deleteTask}
                  onTaskClick={handleTaskClick}
                />
              )
            })}
        </div>

        <DragOverlay>
          {activeTask ? (
            <div className="rotate-3 cursor-grabbing opacity-80">
              <TaskCard
                task={activeTask}
                onDelete={() => {}}
                onClick={() => {}}
              />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <AddTaskDialog
        open={addTaskDialog.open}
        onOpenChange={(open) =>
          setAddTaskDialog((prev) => ({ ...prev, open }))
        }
        onSubmit={handleCreateTask}
        columnTitle={addTaskDialog.columnTitle}
      />

      <TaskDetailsDialog
        open={editTaskDialog.open}
        onOpenChange={(open) =>
          setEditTaskDialog((prev) => ({ ...prev, open }))
        }
        task={editTaskDialog.task}
        onUpdate={handleUpdateTask}
      />
    </>
  )
}
