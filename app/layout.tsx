import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Blog Content Cannibalization Fixer — Fix SEO Cannibalization Between Blog Posts',
  description: 'Identify blog posts competing for the same keywords and get automated consolidation or differentiation strategies. Built for content marketers and SEO agencies.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c3c4042c-6248-440e-aa58-79156f1050f4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
