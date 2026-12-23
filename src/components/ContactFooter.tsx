import { useState } from 'react'
import { BookOpen, Check, Copy, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'

export function ContactFooter() {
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
    <footer id="contact" className="bg-white py-20">
      <div className="section-container">
        <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-8 text-center sm:p-12">
          <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
            Contact
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            함께 문제를 해결할 팀을 찾고 있습니다
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            채용 제안이나 커피챗, 프로젝트 관련 문의는 아래 이메일로 편하게 연락해 주세요.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              <Mail className="h-4 w-4" />
              <span>이메일 보내기</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span className="text-emerald-700">주소 복사 완료</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-500" />
                  <span>{profile.email}</span>
                </>
              )}
            </button>
          </div>

          {(profile.links.github || profile.links.blog || profile.links.linkedin) && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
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

        <div className="mt-10 flex flex-col items-center justify-between gap-2 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.englishName}. All rights reserved.
          </p>
          <p>Built with React, TypeScript & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
