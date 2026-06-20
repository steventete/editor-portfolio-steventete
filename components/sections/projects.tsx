'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations, useLocale } from 'next-intl'
import { SectionWrapper } from '@/components/section-wrapper'
import { ProjectCard } from '@/components/project-card'
import { DotPattern } from '@/components/dot-pattern'
import { staggerContainer } from '@/lib/animations'
import projectsData from '@/data/projects.json'
import type { Project, ProjectType } from '@/types/project'
import { cn } from '@/lib/utils'

type FilterType = 'all' | ProjectType

const filters: { key: string; value: FilterType }[] = [
  { key: 'all', value: 'all' },
  { key: 'shortForm', value: 'short-form' },
  { key: 'longForm', value: 'long-form' },
]

export function Projects() {
  const t = useTranslations('projects')
  const locale = useLocale()
  const [activeFilter, setActiveFilter] = useState<FilterType>('all')

  const projects = projectsData.projects as Project[]
  
  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'all') return true
    return project.type === activeFilter
  })

  return (
    <SectionWrapper id="work" className="overflow-hidden">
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
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            {t('title')} <span className="italic font-light">{t('titleHighlight')}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('description')}
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-2 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={cn(
                'px-6 py-2.5 rounded-full text-sm font-medium transition-all',
                activeFilter === filter.value
                  ? 'bg-foreground text-background'
                  : 'bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80'
              )}
            >
              {t(`filters.${filter.key}`)}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                locale={locale}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
