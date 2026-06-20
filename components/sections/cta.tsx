'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations'

export function CTA() {
  const t = useTranslations('cta')

  const handleScrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 via-transparent to-foreground/5" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-foreground/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-foreground/5 rounded-full blur-3xl" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center"
      >
        {/* Title */}
        <motion.h2 
          variants={fadeInUp}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance"
        >
          {t('title')} <span className="italic font-light">{t('titleHighlight')}</span>
        </motion.h2>

        {/* Description */}
        <motion.p 
          variants={staggerItem}
          className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          {t('description')}
        </motion.p>

        {/* CTA Button */}
        <motion.div 
          variants={staggerItem}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button 
            size="lg" 
            onClick={handleScrollToContact}
            className="group gap-2 px-8"
          >
            {t('button')}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Button>
          
          {/* Availability badge */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </div>
            <Clock size={14} />
            {t('availability')}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
