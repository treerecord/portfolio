import { useState } from 'react'
import {
  ArrowDownRight,
  BookOpen,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react'
import { profile } from '../data/profile'

export function Hero() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-50/90 via-white to-white">
      {/* Subtle architectural dot pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="section-container relative py-20 sm:py-28">
        <div className="max-w-3xl">
          {(profile.openToWork || profile.location) && (
            <div className="mb-6 flex flex-wrap items-center gap-3">
              {profile.openToWork && (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {profile.openToWorkText}
                </span>
              )}
              {profile.location && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                  <MapPin className="h-3.5 w-3.5" />
                  {profile.location}
                </span>
              )}
            </div>
          )}

          <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600 uppercase">
            {profile.role}
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.18]">
            {profile.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {profile.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800"
            >
              <span>주요 프로젝트 보기</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-xs transition-all hover:border-slate-400 hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span className="text-emerald-700">이메일 복사됨!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-500" />
                  <span>{profile.email}</span>
                </>
              )}
            </button>

            {profile.links.resumeUrl && (
              <a
                href={profile.links.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                <FileText className="h-4 w-4 text-slate-500" />
                <span>이력서</span>
              </a>
            )}
          </div>

          {(profile.links.github || profile.links.blog || profile.links.linkedin) && (
            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-500">
              {profile.links.github && (
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-slate-900"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}

              {profile.links.blog && (
                <a
                  href={profile.links.blog}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-slate-900"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>기술 블로그</span>
                </a>
              )}

              {profile.links.linkedin && (
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-slate-900"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
