import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CodePaw — AI Dev Pet',
  description: 'A gamified developer pet platform powered by Xiaomi MiMo V2. Level up your coding skills while raising your AI companion.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Press+Start+2P&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{
        margin: 0,
        padding: 0,
        background: '#0a0a0f',
        color: '#e5e7eb',
        fontFamily: "'JetBrains Mono', monospace",
        minHeight: '100vh',
      }}>
        {children}
      </body>
    </html>
  )
}
