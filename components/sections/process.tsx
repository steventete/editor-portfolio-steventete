'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { SectionWrapper } from '@/components/section-wrapper'
import { staggerContainer, staggerItem } from '@/lib/animations'
import { 
  Search, 
  FileText, 
  Film, 
  MessageSquare, 
  Send
} from 'lucide-react'

const steps = [
  { key: 'discovery', icon: Search, number: '01' },
  { key: 'planning', icon: FileText, number: '02' },
  { key: 'editing', icon: Film, number: '03' },
  { key: 'review', icon: MessageSquare, number: '04' },
  { key: 'delivery', icon: Send, number: '05' },
]

export function Process() {
  const t = useTranslations('process')

  return (
    <SectionWrapper id="process" className="bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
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
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('description')}
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-px bg-border" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.key}
                  variants={staggerItem}
                  className="relative"
                >
                  {/* Step card */}
                  <div className="group relative p-6 rounded-2xl bg-background border border-border/50 hover:border-border transition-all hover:shadow-lg h-full">
                    {/* Number badge */}
                    <div className="absolute -top-3 left-6 px-3 py-1 bg-foreground text-background text-xs font-bold rounded-full">
                      {step.number}
                    </div>

                    {/* Icon */}
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 mt-2 group-hover:bg-foreground/10 transition-colors">
                      <Icon size={24} className="text-foreground" />
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-semibold mb-3">
                      {t(`steps.${step.key}.title`)}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {t(`steps.${step.key}.description`)}
                    </p>
                  </div>

                  {/* Arrow (hidden on mobile) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-24 -right-4 w-8 h-px">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t border-r border-foreground/30 rotate-45" />
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
