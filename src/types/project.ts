export interface Project {
  id: number
  title: string
  link?: string
  period: string
  skills: string[]
  desc: string[]
  imgsrc?: string
  featured?: boolean
  summary?: string
  role?: string
  caseStudy?: {
    problem: string
    solution: string
    result: string
  }
}
