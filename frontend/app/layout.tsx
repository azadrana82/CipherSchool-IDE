import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CipherStudio - Browser-based React IDE',
  description: 'A full-stack browser-based React IDE for writing, previewing, and saving React projects',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-editor-bg text-white">
        {children}
      </body>
    </html>
  )
}