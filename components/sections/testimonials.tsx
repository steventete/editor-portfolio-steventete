'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { SectionWrapper } from '@/components/section-wrapper'
import { DotPattern } from '@/components/dot-pattern'
import { staggerContainer, staggerItem } from '@/lib/animations'
import { Quote } from 'lucide-react'

const testimonials = [
  { key: 'testimonial1' },
  { key: 'testimonial2' },
  { key: 'testimonial3' },
]

export function Testimonials() {
  const t = useTranslations('testimonials')

  return (
    <SectionWrapper className="overflow-hidden">
      <DotPattern />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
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
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 text-balance">
            {t('title')} <span className="italic font-light">{t('titleHighlight')}</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.key}
              variants={staggerItem}
              className="group relative"
            >
              <div className="relative p-8 rounded-2xl bg-secondary/50 backdrop-blur-sm border border-border/50 h-full hover:bg-secondary/80 transition-colors">
                {/* Quote icon */}
                <div className="absolute -top-4 left-8">
                  <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center">
                    <Quote size={14} className="text-background" />
                  </div>
                </div>

                {/* Quote text */}
                <blockquote className="text-lg leading-relaxed mb-6 pt-4">
                  &quot;{t(`items.${testimonial.key}.quote`)}&quot;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  {/* Avatar placeholder */}
                  <div className="w-12 h-12 rounded-full bg-foreground/10 flex items-center justify-center text-lg font-semibold">
                    {t(`items.${testimonial.key}.author`).charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">
                      {t(`items.${testimonial.key}.author`)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t(`items.${testimonial.key}.role`)}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
