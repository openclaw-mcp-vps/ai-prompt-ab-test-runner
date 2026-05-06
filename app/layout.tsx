import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Prompt A/B Test Runner — Split Test Your AI Prompts',
  description: 'Run split tests on AI prompts and measure which versions convert better. Built for product managers using AI features.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="85c9adc9-686e-4199-9694-1d6b3dc52daf"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
