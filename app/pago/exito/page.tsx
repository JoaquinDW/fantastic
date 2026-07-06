"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle, Clock, Home } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import dynamic from "next/dynamic"

const IphoneCarousel = dynamic(() => import("@/components/iphone-carousel"), {
  ssr: false,
})

function PagoExitoContent() {
  const [estado, setEstado] = useState<"loading" | "success" | "error">(
    "loading"
  )
  const [datosCompra, setDatosCompra] = useState<any>(null)
  const [numerosAsignados, setNumerosAsignados] = useState<number[]>([])
  const searchParams = useSearchParams()
  const { toast } = useToast()

  const paymentId =
    searchParams.get("payment_id") || searchParams.get("collection_id")
  const status =
    searchParams.get("status") || searchParams.get("collection_status")
  const preferenceId = searchParams.get("preference_id")
  const externalReference = searchParams.get("external_reference")

  console.log("URL Params:", {
    paymentId,
    status,
    preferenceId,
    externalReference,
    allParams: Object.fromEntries(searchParams.entries()),
  })

  useEffect(() => {
    confirmarPago()
  }, [])

  const confirmarPago = async () => {
    try {
      // Obtener datos del localStorage
      const datosGuardados = localStorage.getItem("sorteo_compra_pendiente")
      if (!datosGuardados) {
        setEstado("error")
        return
      }

      let datos
      try {
        datos = JSON.parse(datosGuardados)
      } catch (error) {
        console.error("Error parsing localStorage data:", error)
        localStorage.removeItem("sorteo_compra_pendiente")
        setEstado("error")
        return
      }

      setDatosCompra(datos)

      // Verificar que el status sea approved
      if (status !== "approved") {
        setEstado("error")
        return
      }

      // Confirmar el pago con nuestro servidor
      const response = await fetch("/api/confirmar-pago", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          paymentId,
          preferenceId,
          status,
          datosCompra: datos,
        }),
      })

      if (!response.ok) {
        throw new Error("Error confirmando pago")
      }

      const result = await response.json()

      if (result.success) {
        setNumerosAsignados(result.numerosAsignados)
        setEstado("success")

        // Limpiar localStorage
        localStorage.removeItem("sorteo_compra_pendiente")

        toast({
          title: "¡Pago confirmado! 🎉",
          description: "Tu compra se procesó correctamente",
        })
      } else {
        setEstado("error")
      }
    } catch (error) {
      console.error("Error confirmando pago:", error)
      setEstado("error")
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo confirmar el pago",
      })
    }
  }

  if (estado === "loading") {
    return (
      <div className="min-h-screen bg-dark-gradient flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-primary/50 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <h2 className="text-xl font-semibold mb-2">
                Confirmando pago...
              </h2>
              <p className="text-muted-foreground">
                Estamos verificando tu pago con MercadoPago
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (estado === "error") {
    return (
      <div className="min-h-screen bg-dark-gradient flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardHeader className="text-center">
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <CardTitle className="text-red-600">Error en el pago</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">
              Hubo un problema procesando tu pago. Puede ser que:
            </p>
            <ul className="text-sm text-muted-foreground text-left space-y-1">
              <li>• El pago fue rechazado</li>
              <li>• La sesión expiró</li>
              <li>• Hubo un error técnico</li>
            </ul>
            <div className="pt-4">
              <Link href="/">
                <Button className="w-full">
                  <Home className="w-4 h-4 mr-2" />
                  Volver al inicio
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-gradient flex items-center justify-center">
      <Card className="w-full max-w-lg mx-4">
        <CardHeader className="text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <CardTitle className="text-green-600">¡Pago exitoso!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Carrusel de 3 fotos del iPhone como contenido principal */}
          <div className="space-y-6">
            <div className="relative">
              <IphoneCarousel />
            </div>

            <div className="text-center space-y-3">
              <h2 className="text-2xl font-display italic font-semibold neon-text">
                ¡Ya estás participando!
              </h2>
              <p className="text-base font-semibold text-foreground">
                Sorteá tu evento soñado en Fantastic Tulum ✨
              </p>
            </div>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold mb-2">
              ¡Gracias por tu compra, {datosCompra?.nombre}!
            </p>
            <p className="text-muted-foreground">
              Tu pago se procesó correctamente y ya tienes tus números
              asignados.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Chances compradas:</span>
              <span className="font-semibold text-foreground">{datosCompra?.chances}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Precio pagado:</span>
              <span className="font-semibold text-primary">
                ${datosCompra?.precio?.toLocaleString()}
              </span>
            </div>
            <div className="border-t border-white/10 pt-3">
              <span className="text-muted-foreground block mb-2">Tus números:</span>
              <div className="flex flex-wrap gap-2">
                {numerosAsignados.map((numero) => (
                  <span
                    key={numero}
                    className="bg-neon-gradient text-white px-3 py-1 rounded-full font-mono font-semibold"
                  >
                    #{numero}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-accent/10 border border-accent/30 rounded-xl p-4 ">
            <p className="text-foreground text-sm">
              <strong>Importante:</strong> Recibirás un email de confirmación
              con todos los detalles de tu compra.
            </p>
          </div>

          <div className="pt-4">
            <Link href="/">
              <Button className="w-full">
                <Home className="w-4 h-4 mr-2" />
                Volver
              </Button>
            </Link>
          </div>

          {/* Texto aclaratorio del sorteo */}
          <div className="mt-6 space-y-4 text-center">
            <div className="rounded-xl p-4 border border-primary/25 bg-primary/10">
              <p className="text-foreground text-sm font-semibold">
                🏆 El ganador se anunciará al vender el 100% de los números
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-dark-gradient flex items-center justify-center">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary/50 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h2 className="text-xl font-semibold mb-2">Cargando...</h2>
            <p className="text-muted-foreground">
              Preparando la confirmación de tu pago
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function PagoExitoPage() {
  return (
    <>
      <Suspense fallback={<LoadingFallback />}>
        <PagoExitoContent />
      </Suspense>
      <Toaster />
    </>
  )
}
