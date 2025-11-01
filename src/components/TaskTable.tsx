"use client"

import { useState, useEffect } from "react"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Trash2, Edit } from "lucide-react"
import { tasks, deleteTask } from "@/lib/data"
import { Task } from "@/types"
import { TaskForm } from "./TaskForm" // IMPORTAR TaskForm

const ITEMS_PER_PAGE = 3

interface TasksTableProps {
  onTaskUpdated?: () => void
}

export function TasksTable({ onTaskUpdated }: TasksTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [allTasks, setAllTasks] = useState<Task[]>([])
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  useEffect(() => {
    setAllTasks(tasks)
  }, [])

  const totalPages = Math.ceil(allTasks.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentTasks = allTasks.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de eliminar esta tarea?')) {
      deleteTask(id)
      setAllTasks([...tasks])
      onTaskUpdated?.()
    }
  }

  const handleEdit = (task: Task) => {
    setEditingTask(task)
  }

  const handleTaskUpdated = () => {
    setAllTasks([...tasks])
    setEditingTask(null)
    onTaskUpdated?.()
  }

  const statusVariant = (status: string) => {
    switch (status) {
      case "completado":
        return "default"
      case "en-progreso":
        return "secondary"
      case "pendiente":
        return "outline"
      default:
        return "outline"
    }
  }

  const priorityVariant = (priority: string) => {
    switch (priority) {
      case "urgente":
        return "destructive"
      case "alta":
        return "default"
      case "media":
        return "secondary"
      case "baja":
        return "outline"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-4">
      {/* Botón para crear nueva tarea */}
      <div className="flex justify-end">
        <TaskForm onTaskCreated={handleTaskUpdated} />
      </div>

      <div className="rounded-md border">
        <Table>
          <TableCaption>Lista de todas las tareas del proyecto</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">
                <Checkbox />
              </TableHead>
              <TableHead>Tarea</TableHead>
              <TableHead>Proyecto</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Prioridad</TableHead>
              <TableHead>Asignado a</TableHead>
              <TableHead>Fecha límite</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentTasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell>
                  <Checkbox />
                </TableCell>
                <TableCell className="font-medium">
                  <div>
                    <div className="font-semibold">{task.title}</div>
                    <div className="text-sm text-muted-foreground">{task.description}</div>
                  </div>
                </TableCell>
                <TableCell>{task.projectId}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant(task.status)}>{task.status}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={priorityVariant(task.priority)}>{task.priority}</Badge>
                </TableCell>
                <TableCell>{task.assignee}</TableCell>
                <TableCell>{task.dateline.toLocaleDateString('es-ES')}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(task)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(task.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Dialog para editar tarea */}
      {editingTask && (
        <TaskForm 
          editTask={editingTask} 
          onTaskCreated={handleTaskUpdated}
        />
      )}

      {/* Paginación */}
      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious 
                href="#" 
                onClick={(e) => {
                  e.preventDefault()
                  setCurrentPage(prev => Math.max(prev - 1, 1))
                }}
              />
            </PaginationItem>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <PaginationItem key={page}>
                <PaginationLink
                  href="#"
                  isActive={currentPage === page}
                  onClick={(e) => {
                    e.preventDefault()
                    setCurrentPage(page)
                  }}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
            
            <PaginationItem>
              <PaginationNext 
                href="#" 
                onClick={(e) => {
                  e.preventDefault()
                  setCurrentPage(prev => Math.min(prev + 1, totalPages))
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  )
}