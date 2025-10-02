import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LegalEase AI',
  description: 'Entenda seus contratos em minutos, sem juridiquês',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}