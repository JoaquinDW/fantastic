"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Upload, FileImage, X, Copy, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface TransferenciaModalProps {
  isOpen: boolean
  onClose: () => void
  pack: {
    chances: number
    precio: number
  } | null
  onSubmit: (data: {
    nombre: string
    email: string
    contacto: string
    comprobanteFile: File
  }) => void
  alias?: string
  titular?: string
}

export function TransferenciaModal({
  isOpen,
  onClose,
  pack,
  onSubmit,
  alias = "ariasezequiel",
  titular = "Arias Ezequiel",
}: TransferenciaModalProps) {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    contacto: "",
  })
  const [comprobanteFile, setComprobanteFile] = useState<File | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [loading, setLoading] = useState(false)
  const [aliasCopiado, setAliasCopiado] = useState(false)
  const { toast } = useToast()

  const copiarAlias = async () => {
    try {
      await navigator.clipboard.writeText(alias)
      setAliasCopiado(true)
      toast({
        title: "¡Alias copiado!",
        description: "Ya puedes pegarlo en tu app bancaria",
      })
      setTimeout(() => setAliasCopiado(false), 2000)
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo copiar el alias",
      })
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleFileSelect = (file: File) => {
    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "application/pdf",
    ]
    if (!validTypes.includes(file.type)) {
      toast({
        variant: "destructive",
        title: "Tipo de archivo no válido",
        description: "Solo se permiten imágenes (JPG, PNG, WEBP) o PDF",
      })
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      toast({
        variant: "destructive",
        title: "Archivo muy grande",
        description: "El archivo debe ser menor a 5MB",
      })
      return
    }
    setComprobanteFile(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFileSelect(file)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.nombre || !formData.contacto) {
      toast({
        variant: "destructive",
        title: "Campos incompletos",
        description: "Por favor completá todos los campos requeridos",
      })
      return
    }

    if (!comprobanteFile) {
      toast({
        variant: "destructive",
        title: "Falta el comprobante",
        description: "Debes subir el comprobante de transferencia",
      })
      return
    }

    setLoading(true)
    try {
      onSubmit({ ...formData, comprobanteFile })
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({ nombre: "", email: "", contacto: "" })
    setComprobanteFile(null)
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  if (!pack) return null

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="dark sm:max-w-md bg-card text-foreground border border-white/10 rounded-2xl px-1 py-10 lg:py-2 overflow-hidden max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-graphite pt-8 pb-5 px-6 text-center -mx-1 -mt-10 lg:-mt-2 mb-4 border-b border-white/10">
          <h2 className="text-2xl font-display italic font-semibold tracking-tight text-white">
            Completá tu compra
          </h2>
          <p className="text-white/60 text-sm mt-1">
            Transferí y cargá el comprobante
          </p>
        </div>

        {/* Monto destacado */}
        <div className="mx-6 mb-4 rounded-xl bg-primary/10 border border-primary/30 p-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-1">Total a transferir</p>
          <p className="text-3xl font-display font-semibold text-foreground tabular-nums">
            ${pack.precio.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {pack.chances} {pack.chances === 1 ? "chance" : "chances"}
          </p>
        </div>

        {/* Alias */}
        <div className="mx-6 mb-5 rounded-xl bg-white/5 border border-white/10 p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-[0.18em] mb-2 font-semibold">
            Alias
          </p>
          <div className="flex items-center gap-2">
            <div className="flex-1 rounded-lg bg-white/5 border border-white/10 px-4 py-3">
              <span className="font-mono text-base text-foreground font-bold tracking-wide">
                {alias}
              </span>
            </div>
            <button
              type="button"
              onClick={copiarAlias}
              className="flex items-center justify-center w-11 h-11 rounded-lg bg-neon-gradient hover:opacity-90 transition-opacity flex-shrink-0"
              aria-label="Copiar alias"
            >
              {aliasCopiado ? (
                <Check className="w-5 h-5 text-white" />
              ) : (
                <Copy className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Titular: {titular}</p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-3">
          <p className="text-xs text-muted-foreground uppercase tracking-[0.18em] font-semibold mb-3">
            Tus datos
          </p>

          <div>
            <Label
              htmlFor="nombre"
              className="text-muted-foreground text-xs mb-1 block"
            >
              Nombre completo *
            </Label>
            <Input
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              placeholder="Juan Pérez"
              className="bg-white/5 border border-white/10 rounded-xl text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary h-11"
              disabled={loading}
            />
          </div>

          <div>
            <Label htmlFor="email" className="text-muted-foreground text-xs mb-1 block">
              Email{" "}
              <span className="text-muted-foreground/60">(recibís tus números acá)</span>
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="juan@email.com"
              className="bg-white/5 border border-white/10 rounded-xl text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary h-11"
              disabled={loading}
            />
          </div>

          <div>
            <Label
              htmlFor="contacto"
              className="text-muted-foreground text-xs mb-1 block"
            >
              WhatsApp o Instagram *
            </Label>
            <Input
              id="contacto"
              name="contacto"
              value={formData.contacto}
              onChange={handleInputChange}
              placeholder="3794123456 o @usuario"
              className="bg-white/5 border border-white/10 rounded-xl text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary h-11"
              disabled={loading}
            />
          </div>

          {/* Comprobante */}
          <div>
            <Label className="text-muted-foreground text-xs mb-1 block uppercase tracking-[0.18em] font-semibold">
              Comprobante *
            </Label>
            <div
              className={`mt-1 rounded-xl border border-dashed p-5 text-center cursor-pointer transition-colors ${
                dragOver
                  ? "border-primary bg-primary/10"
                  : comprobanteFile
                    ? "border-primary bg-primary/10"
                    : "border-white/20 hover:border-primary bg-white/5"
              }`}
              onDrop={handleDrop}
              onDragOver={(e) => {
                e.preventDefault()
                setDragOver(true)
              }}
              onDragLeave={() => setDragOver(false)}
              onClick={() => document.getElementById("file-input")?.click()}
            >
              <input
                id="file-input"
                type="file"
                className="hidden"
                accept="image/*,.pdf"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handleFileSelect(file)
                }}
                disabled={loading}
              />

              {comprobanteFile ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <FileImage className="w-6 h-6 text-primary flex-shrink-0" />
                    <div className="text-left">
                      <p className="text-sm font-medium text-foreground truncate max-w-[180px]">
                        {comprobanteFile.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {(comprobanteFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setComprobanteFile(null)
                    }}
                    className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 flex items-center justify-center flex-shrink-0"
                    disabled={loading}
                    aria-label="Quitar comprobante"
                  >
                    <X className="w-4 h-4 text-foreground" />
                  </button>
                </div>
              ) : (
                <div className="space-y-1">
                  <Upload className="w-7 h-7 text-muted-foreground mx-auto" />
                  <p className="text-sm text-foreground font-medium">
                    Tocá para subir el comprobante
                  </p>
                  <p className="text-xs text-muted-foreground">
                    JPG, PNG, WEBP o PDF · máx. 5MB
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={handleClose}
              disabled={loading}
              className="flex-1 text-foreground hover:bg-white/10 border border-white/10 rounded-xl font-semibold uppercase tracking-wide"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 btn-neon text-base h-11"
            >
              {loading ? "Enviando..." : "Finalizar compra"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
