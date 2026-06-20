'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowDown, Play } from 'lucide-react'
import { getStevenAge } from '@/lib/calculate-age'
import { fadeInUp, blurIn, staggerContainer, staggerItem } from '@/lib/animations'
import { Button } from '@/components/ui/button'
import { DotPattern } from '@/components/dot-pattern'

export function Hero() {
  const t = useTranslations('hero')
  const age = getStevenAge()

  const handleScrollToWork = () => {
    document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleScrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <DotPattern />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none" />

      {/* Decorative blur circles */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-5xl px-6 lg:px-8 text-center"
      >
        {/* Greeting */}
        <motion.p 
          variants={fadeInUp}
          className="text-muted-foreground text-lg mb-4"
        >
          {t('greeting')}
        </motion.p>

        {/* Name */}
        <motion.h1 
          variants={blurIn}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight mb-8"
        >
          {t('name')}
        </motion.h1>

        {/* Tagline */}
        <motion.div 
          variants={staggerItem}
          className="mb-8"
        >
          <p className="text-2xl sm:text-3xl lg:text-4xl text-muted-foreground font-light">
            {t('tagline')}
          </p>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-medium mt-2">
            <span className="italic">{t('taglineHighlight')}</span>
          </p>
        </motion.div>

        {/* Description */}
        <motion.p 
          variants={staggerItem}
          className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12"
        >
          {t('description', { age })}
        </motion.p>

        {/* CTAs */}
        <motion.div 
          variants={staggerItem}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button 
            size="lg" 
            onClick={handleScrollToWork}
            className="group gap-2"
          >
            <Play size={18} className="group-hover:scale-110 transition-transform" />
            {t('cta')}
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            onClick={handleScrollToContact}
          >
            {t('ctaSecondary')}
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute -bottom-36 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ArrowDown size={24} className="text-muted-foreground" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
