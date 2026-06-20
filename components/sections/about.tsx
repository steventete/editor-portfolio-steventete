'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { SectionWrapper } from '@/components/section-wrapper'
import { DotPattern } from '@/components/dot-pattern'
import { staggerContainer, staggerItem, fadeInLeft, fadeInRight } from '@/lib/animations'

const stats = [
  { key: 'experience', value: '5+' },
  { key: 'projects', value: '150+' },
  { key: 'clients', value: '30+' },
  { key: 'retention', value: '40%' },
]

export function About() {
  const t = useTranslations('about')

  return (
    <SectionWrapper id="about" className="overflow-hidden">
      <DotPattern className="opacity-50" />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Content */}
          <motion.div variants={fadeInLeft}>
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              {t('label')}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-8 text-balance">
              {t('title')} <span className="italic font-light">{t('titleHighlight')}</span>
            </h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>{t('paragraph1')}</p>
              <p>{t('paragraph2')}</p>
              <p>{t('paragraph3')}</p>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div 
            variants={fadeInRight}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.key}
                variants={staggerItem}
                className="relative p-6 rounded-2xl bg-secondary/50 backdrop-blur-sm border border-border/50 group hover:bg-secondary transition-colors"
              >
                <span className="text-4xl sm:text-5xl font-bold block mb-2">
                  {stat.value}
                </span>
                <span className="text-sm text-muted-foreground">
                  {t(`stats.${stat.key}`)}
                </span>
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-foreground/5 pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
