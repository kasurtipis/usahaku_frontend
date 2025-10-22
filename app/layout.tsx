import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from "./components/Navbar";
import { NavigationResultTag } from 'next/dist/client/components/segment-cache';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Usahaku - Website UMKM',
  description: 'Website umkm deskripsi',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={inter.variable}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}