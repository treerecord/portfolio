import { Award, Briefcase, GraduationCap } from 'lucide-react'
import { experiences } from '../data/experience'
import type { ExperienceItem } from '../types/portfolio'

function CareerTimelineItem({ item }: { item: ExperienceItem }) {
  return (
    <article className="relative pl-7 sm:pl-9">
      {/* Timeline dot */}
      <span className="absolute top-6 left-0 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-blue-600 bg-white" />

      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs sm:p-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-base font-bold text-slate-950 sm:text-lg">
              {item.organization}
            </h3>
            <span className="text-sm font-medium text-slate-500">
              {item.title}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2 text-xs font-semibold text-slate-500">
            <span>{item.period}</span>
            {item.duration && (
              <span className="rounded-md bg-blue-50 px-2 py-0.5 text-blue-700">
                {item.duration}
              </span>
            )}
          </div>
        </div>

        {item.description && (
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            {item.description}
          </p>
        )}

        {item.highlights && item.highlights.length > 0 && (
          <ul className="mt-3.5 space-y-1.5 border-t border-slate-100 pt-3.5 text-sm leading-relaxed text-slate-700">
            {item.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

export function ExperienceSection() {
  const publicItems = experiences.filter((item) => item.isPublic)
  const careers = publicItems.filter((item) => item.type === 'career')
  const educations = publicItems.filter((item) => item.type === 'education')
  const awards = publicItems.filter((item) => item.type === 'award')

  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 bg-slate-50/70 py-20"
    >
      <div className="section-container">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
              Career Timeline & Education
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              경력 및 학력
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              상세 구현 내용은 위 주요 프로젝트에서, 전체 커리어 흐름은 아래 타임라인에서 확인하실 수 있습니다.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-blue-700">
            <Briefcase className="h-3.5 w-3.5" />
            총 경력 12년 7개월
          </span>
        </div>

        {/* Career Timeline */}
        {careers.length > 0 && (
          <div className="relative space-y-5 before:absolute before:top-7 before:bottom-7 before:left-[6px] before:w-px before:bg-slate-200">
            {careers.map((item) => (
              <CareerTimelineItem key={item.id} item={item} />
            ))}
          </div>
        )}

        {/* Education */}
        {educations.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-slate-900">
              <GraduationCap className="h-4 w-4 text-slate-500" />
              <span>학력</span>
            </h3>
            <div className="grid gap-4 md:grid-cols-3">
              {educations.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5"
                >
                  <div>
                    <span className="text-xs font-semibold text-slate-400">
                      {edu.period}
                    </span>
                    <h4 className="mt-1.5 text-base font-bold text-slate-950">
                      {edu.organization}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">{edu.title}</p>
                  </div>

                  {edu.highlights && edu.highlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                      {edu.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Awards / Certifications (optional) */}
        {awards.length > 0 && (
          <div className="mt-10">
            <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-slate-900">
              <Award className="h-4 w-4 text-amber-600" />
              <span>자격 · 수상</span>
            </h3>
            <div className="space-y-3">
              {awards.map((award) => (
                <div
                  key={award.id}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-slate-950">
                        {award.organization}
                      </h4>
                      <p className="text-xs text-slate-600">{award.title}</p>
                    </div>
                    <span className="text-xs font-semibold text-slate-400">
                      {award.period}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
