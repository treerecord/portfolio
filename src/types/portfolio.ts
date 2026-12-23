export type ProjectCategory = 'App' | 'Backend' | 'Full-stack' | 'Security / R&D'

export interface CorePillar {
  title: string
  category: ProjectCategory
  description: string
  highlights: string[]
}

export interface SkillGroup {
  category: string
  items: {
    name: string
    primary?: boolean
  }[]
}

export interface Profile {
  name: string
  englishName: string
  role: string
  headline: string
  subheadline: string
  /** 자기소개 문단 배열 (About 섹션 상단에 표시) */
  about?: string[]
  /** 구직 중 상태 배지 표시 여부 */
  openToWork: boolean
  openToWorkText: string
  location?: string
  email: string
  links: {
    github?: string
    blog?: string
    linkedin?: string
    resumeUrl?: string
  }
  pillars: CorePillar[]
  skills: SkillGroup[]
}

export interface ProjectImage {
  /** public 폴더 기준 경로 (예: 'images/projects/app-1.png') */
  src: string
  caption?: string
}

export interface Project {
  id: string
  /** false로 설정하면 데이터를 삭제하지 않고 화면에서만 숨길 수 있습니다. */
  isPublic: boolean
  title: string
  subtitle: string
  category: ProjectCategory
  /** 카드·모달 상단 배지에 표시할 상세 라벨 (미지정 시 category 표시) */
  categoryLabel?: string
  period: string
  role: string
  teamSize: string
  summary: string
  metrics: string[]
  techStack: string[]
  problem?: string
  solution?: string[]
  outcome?: string[]
  images?: ProjectImage[]
  /** 'portrait'이면 모바일 앱 세로 스크린샷 비율(9:16)로 잘림 없이 표시합니다. */
  imageLayout?: 'landscape' | 'portrait'
  githubUrl?: string
  demoUrl?: string
}

export interface ExperienceDetail {
  heading: string
  summary?: string
  bullets: string[]
}

export interface ExperienceItem {
  id: string
  isPublic: boolean
  type: 'career' | 'education' | 'award'
  organization: string
  title: string
  period: string
  duration?: string
  description?: string
  highlights?: string[]
  details?: ExperienceDetail[]
}
