import { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'gemmaChat',
  description: 'AI Chatbot powered by gemma4',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
