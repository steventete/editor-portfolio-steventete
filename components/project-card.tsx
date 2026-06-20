'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { TrendingUp, ExternalLink } from 'lucide-react'
import type { Project } from '@/types/project'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  locale: string
}

const hookTypeColors: Record<string, string> = {
  educational: 'bg-blue-500/10 text-blue-600',
  storytelling: 'bg-purple-500/10 text-purple-600',
  viral: 'bg-red-500/10 text-red-600',
  entertainment: 'bg-yellow-500/10 text-yellow-600',
  documentary: 'bg-green-500/10 text-green-600',
  promotional: 'bg-orange-500/10 text-orange-600',
  tutorial: 'bg-cyan-500/10 text-cyan-600',
}

export function ProjectCard({ project, locale }: ProjectCardProps) {
  const t = useTranslations('projects')

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="group relative rounded-2xl overflow-hidden bg-background border border-border/50 hover:border-border transition-all hover:shadow-xl"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-secondary">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
            <ExternalLink size={24} className="text-black" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">

        {/* Title */}
        <h3 className="text-lg font-semibold mb-2 group-hover:text-foreground/80 transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        {project.description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {locale === 'es' ? project.description.es : project.description.en}
          </p>
        )}

        {/* Tags */}
        <div className="flex items-center gap-2 flex-wrap">
          {project.client && (
            <span className="text-xs text-muted-foreground">
              {project.client}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
