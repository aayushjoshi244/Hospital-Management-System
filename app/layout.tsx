// app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import { AppProvider } from './context/AppContext'
import AppLayout from '../components/AppLayout'

export const metadata: Metadata = {
  title: 'Hospital Management System',
  description: 'Professional Hospital Management Solution',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <AppLayout>
            {children}
          </AppLayout>
        </AppProvider>
      </body>
    </html>
  )
}