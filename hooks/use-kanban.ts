"use client"

import { useCallback } from "react"
import { useLocalStorage } from "./use-local-storage"
import type { KanbanBoard, Task, Column } from "@/types/kanban"

const DEFAULT_BOARD: KanbanBoard = {
  columns: [
    { id: "todo", title: "TODO", order: 0 },
    { id: "in-progress", title: "In Progress", order: 1 },
    { id: "completed", title: "Completed", order: 2 },
  ],
  tasks: [],
}

export function useKanban() {
  const [board, setBoard, isLoaded] = useLocalStorage<KanbanBoard>(
    "kanban-board",
    DEFAULT_BOARD
  )

  const addTask = useCallback(
    (columnId: string, title: string, description: string) => {
      const newTask: Task = {
        id: crypto.randomUUID(),
        title,
        description,
        columnId,
        order: board.tasks.filter((t) => t.columnId === columnId).length,
        createdAt: new Date().toISOString(),
      }

      setBoard((prev) => ({
        ...prev,
        tasks: [...prev.tasks, newTask],
      }))
    },
    [board.tasks, setBoard]
  )

  const updateTask = useCallback(
    (taskId: string, updates: Partial<Task>) => {
      setBoard((prev) => ({
        ...prev,
        tasks: prev.tasks.map((task) =>
          task.id === taskId ? { ...task, ...updates } : task
        ),
      }))
    },
    [setBoard]
  )

  const deleteTask = useCallback(
    (taskId: string) => {
      setBoard((prev) => ({
        ...prev,
        tasks: prev.tasks.filter((task) => task.id !== taskId),
      }))
    },
    [setBoard]
  )

  const moveTask = useCallback(
    (taskId: string, newColumnId: string, newOrder: number) => {
      setBoard((prev) => {
        const task = prev.tasks.find((t) => t.id === taskId)
        if (!task) return prev

        const oldColumnId = task.columnId
        let updatedTasks = [...prev.tasks]

        // Remove task from old position
        updatedTasks = updatedTasks.filter((t) => t.id !== taskId)

        // Update orders in old column
        updatedTasks = updatedTasks.map((t) =>
          t.columnId === oldColumnId && t.order > task.order
            ? { ...t, order: t.order - 1 }
            : t
        )

        // Update orders in new column
        updatedTasks = updatedTasks.map((t) =>
          t.columnId === newColumnId && t.order >= newOrder
            ? { ...t, order: t.order + 1 }
            : t
        )

        // Insert task at new position
        updatedTasks.push({
          ...task,
          columnId: newColumnId,
          order: newOrder,
        })

        return { ...prev, tasks: updatedTasks }
      })
    },
    [setBoard]
  )

  const addColumn = useCallback(
    (title: string) => {
      const newColumn: Column = {
        id: crypto.randomUUID(),
        title,
        order: board.columns.length,
      }

      setBoard((prev) => ({
        ...prev,
        columns: [...prev.columns, newColumn],
      }))
    },
    [board.columns.length, setBoard]
  )

  const updateColumn = useCallback(
    (columnId: string, title: string) => {
      setBoard((prev) => ({
        ...prev,
        columns: prev.columns.map((col) =>
          col.id === columnId ? { ...col, title } : col
        ),
      }))
    },
    [setBoard]
  )

  const deleteColumn = useCallback(
    (columnId: string) => {
      setBoard((prev) => ({
        columns: prev.columns.filter((col) => col.id !== columnId),
        tasks: prev.tasks.filter((task) => task.columnId !== columnId),
      }))
    },
    [setBoard]
  )

  return {
    board,
    isLoaded,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    addColumn,
    updateColumn,
    deleteColumn,
  }
}
