"use client"

import { useState, useEffect } from "react"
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { projects, teamMembers, addProject, updateProject } from "@/lib/data"
import { Project } from "@/types"

interface ProjectFormProps {
  onProjectCreated?: () => void
  editProject?: Project
}

export function ProjectForm({ onProjectCreated, editProject }: ProjectFormProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [alert, setAlert] = useState<{ type: 'success' | 'error', message: string } | null>(null)
  const [selectedMembers, setSelectedMembers] = useState<string[]>([])
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    priority: "media" as 'baja' | 'media' | 'alta' | 'urgente',
    status: "planificado" as 'planificado' | 'en-progreso' | 'en-revision' | 'completado',
    progress: 0,
    team: 1,
  })

  useEffect(() => {
    if (editProject) {
      setFormData({
        title: editProject.title,
        description: editProject.description,
        category: editProject.category,
        priority: editProject.priority,
        status: editProject.status,
        progress: editProject.progress,
        team: editProject.team,
      })
      setSelectedMembers(editProject.members || [])
    }
  }, [editProject])

  const showAlert = (type: 'success' | 'error', message: string) => {
    setAlert({ type, message })
    setTimeout(() => setAlert(null), 3000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (!formData.title || !formData.description) {
        showAlert('error', 'Título y descripción son obligatorios')
        return
      }

      // CREAR projectData CON EL TIPO CORRECTO
      const projectData: Omit<Project, 'id'> = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        priority: formData.priority,
        status: formData.status,
        progress: formData.progress,
        team: formData.team,
        members: selectedMembers,
        startDate: editProject ? editProject.startDate : new Date(),
        endDate: editProject ? editProject.endDate : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }

      if (editProject) {
        // PARA UPDATE, USAMOS Partial<Project>
        const updates: Partial<Project> = {
          title: projectData.title,
          description: projectData.description,
          category: projectData.category,
          priority: projectData.priority,
          status: projectData.status,
          progress: projectData.progress,
          team: projectData.team,
          members: projectData.members
        }
        updateProject(editProject.id, updates)
        showAlert('success', 'Proyecto actualizado exitosamente')
      } else {
        // PARA CREATE, USAMOS Omit<Project, 'id'>
        addProject(projectData)
        showAlert('success', 'Proyecto creado exitosamente')
      }

      setOpen(false)
      resetForm()
      onProjectCreated?.()
    } catch (error) {
      showAlert('error', 'Error al guardar el proyecto')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "",
      priority: "media",
      status: "planificado",
      progress: 0,
      team: 1,
    })
    setSelectedMembers([])
  }

  const toggleMember = (memberId: string) => {
    setSelectedMembers(prev =>
      prev.includes(memberId)
        ? prev.filter(id => id !== memberId)
        : [...prev, memberId]
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button onClick={resetForm}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-4 w-4">
            <path d="M5 12h14" />
            <path d="M12 5v14" />
          </svg>
          {editProject ? 'Editar Proyecto' : 'Nuevo Proyecto'}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px] max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {editProject ? 'Editar Proyecto' : 'Crear Nuevo Proyecto'}
            </DialogTitle>
            <DialogDescription>
              Completa la información del proyecto.
            </DialogDescription>
          </DialogHeader>
          
          {alert && (
            <Alert variant={alert.type === 'error' ? 'destructive' : 'default'}>
              <AlertDescription>{alert.message}</AlertDescription>
            </Alert>
          )}

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">
                Nombre del Proyecto <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                placeholder="Mi Proyecto Increíble"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">
                Descripción <span className="text-red-500">*</span>
              </Label>
              <Input
                id="description"
                placeholder="Breve descripción del proyecto..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="category">Categoría</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="web">Desarrollo Web</SelectItem>
                    <SelectItem value="mobile">Desarrollo Mobile</SelectItem>
                    <SelectItem value="design">Diseño</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="priority">Prioridad</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value: 'baja' | 'media' | 'alta' | 'urgente') => setFormData({ ...formData, priority: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona prioridad" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="baja">Baja</SelectItem>
                    <SelectItem value="media">Media</SelectItem>
                    <SelectItem value="alta">Alta</SelectItem>
                    <SelectItem value="urgente">Urgente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="status">Estado</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value: 'planificado' | 'en-progreso' | 'en-revision' | 'completado') => setFormData({ ...formData, status: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="planificado">Planificado</SelectItem>
                    <SelectItem value="en-progreso">En Progreso</SelectItem>
                    <SelectItem value="en-revision">En Revisión</SelectItem>
                    <SelectItem value="completado">Completado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="progress">Progreso (%)</Label>
                <Input
                  id="progress"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.progress}
                  onChange={(e) => setFormData({ ...formData, progress: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Miembros del Equipo</Label>
              <div className="border rounded-md p-4 max-h-40 overflow-y-auto">
                {teamMembers.map((member) => (
                  <div key={member.id} className="flex items-center space-x-2 py-2">
                    <Checkbox
                      checked={selectedMembers.includes(member.id)}
                      onCheckedChange={() => toggleMember(member.id)}
                    />
                    <Label className="flex-1">
                      {member.name} - {member.position}
                    </Label>
                    <Badge variant="outline">{member.role}</Badge>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                {selectedMembers.length} miembros seleccionados
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Guardando..." : editProject ? "Actualizar" : "Crear"} Proyecto
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}