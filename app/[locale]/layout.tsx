/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import '../globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Steven Tete | Video Editor Profesional',
  description: 'Editor de video con 5 años de experiencia especializado en storytelling, retención y contenido de alto impacto. No edito videos. Construyo contenido que retiene la atención.',
  keywords: ['video editor', 'editor de video', 'storytelling', 'motion graphics', 'YouTube', 'content creator', 'Steven Tete'],
  authors: [{ name: 'Steven Tete' }],
  creator: 'Steven Tete',
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    alternateLocale: 'en_US',
    title: 'Steven Tete | Video Editor Profesional',
    description: 'Editor de video con 5 años de experiencia especializado en storytelling, retención y contenido de alto impacto.',
    siteName: 'Steven Tete Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Steven Tete | Video Editor Profesional',
    description: 'Editor de video con 5 años de experiencia especializado en storytelling, retención y contenido de alto impacto.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: any
}) {
  const { locale } = await params
  
  if (!routing.locales.includes(locale as any)) {
    notFound()
  }

  const messages = await getMessages()

  return (
    <html lang={locale} className={`${inter.variable} ${playfair.variable} bg-background scroll-smooth`} suppressHydrationWarning>
      <body className="font-sans antialiased transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <NextIntlClientProvider messages={messages}>
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
