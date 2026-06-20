'use client'

import AfterEffectsIcon from "../icons/after-effects";
import PhotoshopIcon from "../icons/photoshop";
import PremiereIcon from "../icons/premiere";
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { SectionWrapper } from '@/components/section-wrapper'
import { staggerContainer, staggerItem } from '@/lib/animations'
import {  
  Volume2, 
  Palette,
  TrendingUp,
  Clock,
  BookOpen,
  Heart
} from 'lucide-react'
import { AuditionIcon } from "../icons/audition";
import DavinciResolveIcon from "../icons/davinci-resolve";


const software = [
  { key: 'premiere', icon: PremiereIcon },
  { key: 'afterEffects', icon: AfterEffectsIcon },
  { key: 'photoshop', icon: PhotoshopIcon },
  { key: 'audition', icon: AuditionIcon },
  { key: 'davinci', icon: DavinciResolveIcon },
]

const capabilities = [
  { key: 'retention', icon: TrendingUp },
  { key: 'pacing', icon: Clock },
  { key: 'storytelling', icon: BookOpen },
  { key: 'engagement', icon: Heart },
]

export function Skills() {
  const t = useTranslations('skills')

  return (
    <SectionWrapper id="skills" className="bg-secondary/30">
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

        {/* Software Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-20"
        >
          {software.map((item) => {
            const Icon = item.icon as React.ComponentType<any>
            return (
              <motion.div
                key={item.key}
                variants={staggerItem}
                className="group relative p-6 rounded-2xl bg-background border border-border/50 hover:border-border transition-all hover:shadow-lg"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon size={24} className="text-foreground" />
                  </div>
                  <h3 className="font-semibold mb-2">{t(`items.${item.key}.name`)}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`items.${item.key}.description`)}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Capabilities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl sm:text-3xl font-bold">
            {t('capabilities.title')}
          </h3>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {capabilities.map((item) => {
            const Icon = item.icon as React.ComponentType<any>
            return (
              <motion.div
                key={item.key}
                variants={staggerItem}
                className="group relative p-8 rounded-2xl bg-background border border-border/50 hover:border-foreground/20 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-foreground/5 flex items-center justify-center mb-6 group-hover:bg-foreground/10 transition-colors">
                  <Icon size={28} className="text-foreground" />
                </div>
                <h4 className="text-xl font-semibold mb-3">
                  {t(`capabilities.${item.key}.title`)}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {t(`capabilities.${item.key}.description`)}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
