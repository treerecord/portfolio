import {
  CheckCircle2,
  Layers,
  MonitorSmartphone,
  Server,
  Shield,
} from 'lucide-react'
import { profile } from '../data/profile'
import type { ProjectCategory } from '../types/portfolio'

const categoryVisual: Record<
  ProjectCategory,
  { icon: typeof MonitorSmartphone; badgeClass: string; iconBgClass: string }
> = {
  App: {
    icon: MonitorSmartphone,
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    iconBgClass: 'bg-emerald-50 text-emerald-600',
  },
  Backend: {
    icon: Server,
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    iconBgClass: 'bg-blue-50 text-blue-600',
  },
  'Full-stack': {
    icon: Layers,
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    iconBgClass: 'bg-indigo-50 text-indigo-600',
  },
  'Security / R&D': {
    icon: Shield,
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    iconBgClass: 'bg-amber-50 text-amber-600',
  },
}

export function PillarsAndSkills() {
  return (
    <>
      {/* Core Engineering Pillars */}
      <section id="about" className="border-b border-slate-200/80 py-20">
        <div className="section-container">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
              About & Core Strengths
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              소개 및 핵심 개발 역량
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              웹·백엔드·앱·시스템 개발 경험을 바탕으로 안정적인 시스템을 구현해 온 개발자입니다.
            </p>
          </div>

          {profile.about && profile.about.length > 0 && (
            <div className="mb-8 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-6 sm:p-7">
              <div className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                {profile.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            {profile.pillars.map((pillar) => {
              const visual = categoryVisual[pillar.category]
              const Icon = visual.icon

              return (
                <div
                  key={pillar.title}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${visual.iconBgClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${visual.badgeClass}`}
                    >
                      {pillar.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                    {pillar.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Categorized Skills */}
      <section id="skills" className="border-b border-slate-200/80 bg-slate-50/70 py-20">
        <div className="section-container">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
                Tech Stack
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                기술 스택
              </h2>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-900" />
                주력 기술
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full border border-slate-300 bg-white" />
                프로젝트 활용 경험
              </span>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {profile.skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-slate-200/90 bg-white p-6"
              >
                <h3 className="mb-4 text-sm font-bold tracking-tight text-slate-900">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      className={
                        skill.primary
                          ? 'rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white'
                          : 'rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700'
                      }
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
