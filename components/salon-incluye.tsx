"use client"

import {
  Building2,
  Waves,
  SquareParking,
  Armchair,
  Speaker,
  Candy,
  Cake,
  ChefHat,
  Refrigerator,
  type LucideIcon,
} from "lucide-react"

interface Amenity {
  icon: LucideIcon
  titulo: string
  descripcion: string
}

const AMENITIES: Amenity[] = [
  {
    icon: Building2,
    titulo: "Amplio salón",
    descripcion: "Espacio amplio y preparado para tu evento",
  },
  {
    icon: Waves,
    titulo: "Piscina",
    descripcion: "Pileta para disfrutar a pleno el día",
  },
  {
    icon: SquareParking,
    titulo: "Estacionamiento",
    descripcion: "Lugar cómodo para todos tus invitados",
  },
  {
    icon: Armchair,
    titulo: "Mesas y sillas",
    descripcion: "Mobiliario completo incluido y listo",
  },
  {
    icon: Speaker,
    titulo: "Sonido",
    descripcion: "Equipo de sonido para que no falte música",
  },
  {
    icon: Candy,
    titulo: "Candy bar",
    descripcion: "Juego de candy completo + candy de gomitas",
  },
  {
    icon: Cake,
    titulo: "Posa torta",
    descripcion: "Para lucir la torta en el momento más dulce",
  },
  {
    icon: ChefHat,
    titulo: "Cocina equipada",
    descripcion: "Horno disponible para tus preparaciones",
  },
  {
    icon: Refrigerator,
    titulo: "Heladera y freezers",
    descripcion: "Frío de sobra para bebidas y comida",
  },
]

export function SalonIncluye() {
  return (
    <section className="py-20 border-t border-border">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <span className="kicker mx-auto mb-3">El salón</span>
          <h2 className="text-4xl lg:text-5xl font-display italic font-semibold tracking-tight text-foreground mb-3">
            Todo lo que incluye
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Un evento sin preocupaciones: te damos todo listo para que solo
            disfrutes.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {AMENITIES.map(({ icon: Icon, titulo, descripcion }) => (
            <div
              key={titulo}
              className="card-clean hard-shadow-sm p-5 flex flex-col gap-3 hover:-translate-y-0.5 transition-transform duration-200"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-primary/15 border border-white/10">
                <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-foreground font-semibold text-base leading-tight">
                  {titulo}
                </h3>
                <p className="text-muted-foreground text-xs mt-1 leading-snug">
                  {descripcion}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
