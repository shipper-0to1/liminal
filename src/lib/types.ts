export type Echo = {
  id: string
  text: string
  x: number // 0-100 %
  y: number // 0-100 %
  createdAt: number
  author?: string
}

export type LiminalSpace = {
  id: string
  title: string
  prompt: string
  tags: string[]
  seed: number
  palette: 'fog' | 'fluorescent' | 'amber' | 'void' | 'pool'
  echoes: Echo[]
  createdAt: number
  visits: number
}

export type CreateSpaceInput = {
  title: string
  prompt: string
  tags: string[]
  palette: LiminalSpace['palette']
}
