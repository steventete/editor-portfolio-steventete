'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Heart } from 'lucide-react'

export function Footer() {
  const t = useTranslations('footer')
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-12 border-t border-border/50"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <a 
            href="#" 
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="text-lg font-semibold tracking-tight"
          >
            Steven<span className="text-muted-foreground font-light italic">Tete</span>
          </a>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground text-center">
            &copy; {currentYear} Steven Tete. {t('rights')}
          </p>

          {/* Made with */}
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            {t('madeWith')} <Heart size={14} className="text-red-500 fill-red-500" />
          </p>
        </div>
      </div>
    </motion.footer>
  )
}
