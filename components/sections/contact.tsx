'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { SectionWrapper } from '@/components/section-wrapper'
import { staggerContainer, staggerItem } from '@/lib/animations'
import { Mail, Instagram, ArrowUpRight } from 'lucide-react'

const contactLinks = [
  {
    key: 'email',
    icon: Mail,
    label: 'contacto.simplettech@gmail.com',
    href: 'mailto:contacto.simplettech@gmail.com',
  },
  {
    key: 'instagram',
    icon: Instagram,
    label: '@steventetev',
    href: 'https://www.instagram.com/steventetev/',
  },
]

export function Contact() {
  const t = useTranslations('contact')

  return (
    <SectionWrapper id="contact" className="bg-secondary/30">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
            {t('label')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            {t('title')} <span className="italic font-light">{t('titleHighlight')}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            {t('description')}
          </p>
        </motion.div>

        {/* Contact Links */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 gap-6"
        >
          {contactLinks.map((link) => {
            const Icon = link.icon
            return (
              <motion.a
                key={link.key}
                href={link.href}
                target={link.key === 'instagram' ? '_blank' : undefined}
                rel={link.key === 'instagram' ? 'noopener noreferrer' : undefined}
                variants={staggerItem}
                className="group relative p-8 rounded-2xl bg-background border border-border/50 hover:border-border transition-all hover:shadow-lg flex items-center gap-6"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-foreground/5 flex items-center justify-center flex-shrink-0 group-hover:bg-foreground/10 transition-colors">
                  <Icon size={24} className="text-foreground" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground mb-1">
                    {t(link.key)}
                  </p>
                  <p className="font-semibold truncate">
                    {link.label}
                  </p>
                </div>

                {/* Arrow */}
                <ArrowUpRight size={20} className="text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" />
              </motion.a>
            )
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
