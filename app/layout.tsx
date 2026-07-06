import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

const playfairDisplay = Playfair_Display({
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  // metadataBase: new URL("https://www.fantastictulum.com"),
  title: "Fantastic",
  description:
    "Sorteá tu evento soñado en Fantastic: salón, piscina, candy bar, decoración y todo incluido.",
  generator: "v0.dev",
  icons: {
    icon: "/fantastic-logo.jpg",
    shortcut: "/fantastic-logo.jpg",
    apple: "/fantastic-logo.jpg",
  },
  openGraph: {
    type: "website",
    url: "https://www.fantastictulum.com",
    siteName: "Fantastic",
    title: "Fantastic",
    description:
      "Sorteá tu evento soñado en Fantastic: salón, piscina, candy bar, decoración y todo incluido.",
    images: [
      {
        url: "/fantastic-logo.jpg",
        width: 1200,
        height: 630,
        alt: "Logo de Fantastic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fantastic",
    description:
      "Sorteá tu evento soñado en Fantastic: salón, piscina, candy bar, decoración y todo incluido.",
    images: ["/fantastic-logo.jpg"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${playfairDisplay.variable} ${inter.variable} ${GeistMono.variable}`}
    >
      <head>
        <link rel="icon" href="/fantastic-logo.jpg" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
