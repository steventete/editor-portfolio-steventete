export type ProjectType = 'short-form' | 'long-form'

export type HookType = 
  | 'educational'
  | 'storytelling'
  | 'viral'
  | 'entertainment'
  | 'documentary'
  | 'promotional'
  | 'tutorial'

export interface Project {
  id: string
  title: string
  type: ProjectType
  thumbnail: string
  platform?: 'YouTube' | 'Instagram' | 'TikTok' | 'Other'
  result: string
  hook_type: HookType
  client?: string
  description?: {
    es: string
    en: string
  }
}
