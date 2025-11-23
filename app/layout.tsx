import './globals.css'

import React from 'react'

export const metadata = {
  title: 'Fake News Detector',
  description: 'AI-powered fake news detection using stacking model approach'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  )
}

