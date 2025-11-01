"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { settings, updateSettings } from "@/lib/data"

export function SettingsForm() {
  const [formData, setFormData] = useState(settings)
  const [alert, setAlert] = useState<{ type: 'success' | 'error', message: string } | null>(null)

  useEffect(() => {
    setFormData(settings)
  }, [])

  const showAlert = (type: 'success' | 'error', message: string) => {
    setAlert({ type, message })
    setTimeout(() => setAlert(null), 3000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    try {
      updateSettings(formData)
      showAlert('success', 'Configuración guardada exitosamente')
    } catch (error) {
      showAlert('error', 'Error al guardar la configuración')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {alert && (
        <Alert variant={alert.type === 'error' ? 'destructive' : 'default'}>
          <AlertDescription>{alert.message}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="theme">Tema</Label>
          <Select
            value={formData.theme}
            onValueChange={(value: 'light' | 'dark' | 'system') => 
              setFormData({ ...formData, theme: value })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecciona un tema" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">Claro</SelectItem>
              <SelectItem value="dark">Oscuro</SelectItem>
              <SelectItem value="system">Sistema</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="language">Idioma</Label>
          <Select
            value={formData.language}
            onValueChange={(value) => setFormData({ ...formData, language: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecciona un idioma" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="es">Español</SelectItem>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="fr">Français</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="timezone">Zona horaria</Label>
          <Select
            value={formData.timezone}
            onValueChange={(value) => setFormData({ ...formData, timezone: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecciona zona horaria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="America/Lima">Lima (GMT-5)</SelectItem>
              <SelectItem value="America/Mexico_City">Ciudad de México (GMT-6)</SelectItem>
              <SelectItem value="America/New_York">New York (GMT-5)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="notifications" className="flex flex-col space-y-1">
            <span>Notificaciones</span>
            <span className="font-normal text-sm text-muted-foreground">
              Recibir notificaciones del sistema
            </span>
          </Label>
          <Switch
            checked={formData.notifications}
            onCheckedChange={(checked) => setFormData({ ...formData, notifications: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="autoSave" className="flex flex-col space-y-1">
            <span>Guardado automático</span>
            <span className="font-normal text-sm text-muted-foreground">
              Guardar cambios automáticamente
            </span>
          </Label>
          <Switch
            checked={formData.autoSave}
            onCheckedChange={(checked) => setFormData({ ...formData, autoSave: checked })}
          />
        </div>
      </div>

      <Button type="submit">Guardar Configuración</Button>
    </form>
  )
}