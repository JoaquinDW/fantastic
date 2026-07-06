"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export function Header({ marca = "Fantastic Tulum" }: { marca?: string }) {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-white/10 bg-white/5 transition-transform duration-200 group-hover:-translate-y-0.5">
              <Image
                src="/fantastic-logo.jpg"
                alt={marca}
                fill
                className="object-contain p-0.5"
              />
            </div>
            <span className="text-xl font-display italic font-semibold tracking-tight neon-text">
              {marca}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link
              href="/"
              className="text-muted-foreground hover:text-foreground rounded-full transition-colors duration-200 text-xs font-semibold uppercase tracking-widest px-4 py-2"
            >
              Inicio
            </Link>
            <Link
              href="#ganadores"
              className="text-muted-foreground hover:text-foreground rounded-full transition-colors duration-200 text-xs font-semibold uppercase tracking-widest px-4 py-2"
            >
              Ganadores
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="md:hidden text-foreground rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors p-2"
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          >
            {menuAbierto ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuAbierto && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-2">
              <Link
                href="/"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 px-2 py-2 text-sm font-semibold uppercase tracking-widest"
                onClick={() => setMenuAbierto(false)}
              >
                Inicio
              </Link>
              <Link
                href="#ganadores"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 px-2 py-2 text-sm font-semibold uppercase tracking-widest"
                onClick={() => setMenuAbierto(false)}
              >
                Ganadores
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
