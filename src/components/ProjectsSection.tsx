import { useEffect, useMemo, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Images,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import { projects } from '../data/projects'
import type { Project, ProjectCategory } from '../types/portfolio'

const categoryStyles: Record<ProjectCategory, string> = {
  App: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  Backend: 'border-blue-200 bg-blue-50 text-blue-700',
  'Full-stack': 'border-indigo-200 bg-indigo-50 text-indigo-700',
  'Security / R&D': 'border-amber-200 bg-amber-50 text-amber-700',
}

function resolveAssetUrl(src: string): string {
  if (/^https?:\/\//i.test(src) || src.startsWith('data:')) {
    return src
  }
  const normalized = src
    .replace(/^\/+/, '')
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/')
  return `${import.meta.env.BASE_URL}${normalized}`
}

export function ProjectsSection() {
  const [galleryProject, setGalleryProject] = useState<Project | null>(null)
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  const publicProjects = useMemo(
    () => projects.filter((project) => project.isPublic),
    [],
  )

  const openImageGallery = (project: Project, imageIndex = 0) => {
    if (!project.images || project.images.length === 0) return
    setGalleryProject(project)
    setActiveImageIndex(imageIndex)
  }

  useEffect(() => {
    if (!galleryProject) return

    const imagesCount = galleryProject.images?.length ?? 0

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setGalleryProject(null)
      } else if (imagesCount > 1 && event.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % imagesCount)
      } else if (imagesCount > 1 && event.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev - 1 + imagesCount) % imagesCount)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [galleryProject])

  const modalImages = galleryProject?.images ?? []
  const currentModalImage = modalImages[activeImageIndex]

  return (
    <section id="projects" className="border-b border-slate-200/80 py-20">
      <div className="section-container">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
            Selected Projects
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            주요 프로젝트
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            실무와 R&D에서 주도적으로 설계·구현한 대표 프로젝트입니다.
          </p>
        </div>

        <div className="grid gap-6">
          {publicProjects.map((project) => {
            const images = project.images ?? []
            const previewImages = images.slice(0, 4)

            return (
              <article
                key={project.id}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-slate-300 hover:shadow-md sm:p-7"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${categoryStyles[project.category]}`}
                      >
                        {project.categoryLabel ?? project.category}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {project.period}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                        <Users className="h-3.5 w-3.5" />
                        {project.teamSize}
                      </span>
                      {images.length > 0 && (
                        <>
                          <span className="text-slate-300">·</span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                            <Images className="h-3.5 w-3.5" />
                            화면 {images.length}장
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-950">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-500">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600">
                  {project.summary.split('\n').map((line, index) => (
                    <p
                      key={`${project.id}-summary-${index}`}
                      className={
                        line.startsWith('•')
                          ? 'pl-1 text-slate-600'
                          : 'font-medium text-slate-800'
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>

                {/* Optional Thumbnail Strip (click to zoom) */}
                {previewImages.length > 0 && (
                  <div
                    className={
                      project.imageLayout === 'portrait'
                        ? 'mt-5 grid max-w-xl grid-cols-3 gap-3'
                        : 'mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4'
                    }
                  >
                    {previewImages.map((img, idx) => {
                      const remaining = images.length - previewImages.length
                      const isLastWithMore =
                        idx === previewImages.length - 1 && remaining > 0

                      return (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => openImageGallery(project, idx)}
                          className={`group/thumb relative cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            project.imageLayout === 'portrait'
                              ? 'aspect-[9/16]'
                              : 'aspect-[16/10]'
                          }`}
                        >
                          <img
                            src={resolveAssetUrl(img.src)}
                            alt={img.caption ?? `${project.title} 스크린샷 ${idx + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-200 group-hover/thumb:scale-105"
                          />
                          {isLastWithMore && (
                            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/55 text-xs font-bold text-white">
                              +{remaining}장 더보기
                            </div>
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}

                {/* Key Highlights */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-1 text-xs font-semibold text-blue-800"
                    >
                      <Sparkles className="h-3 w-3 text-blue-600" />
                      {metric}
                    </span>
                  ))}
                </div>

                {/* Footer: Tech stack & role */}
                <div className="mt-6 flex flex-col justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="shrink-0 text-xs font-medium text-slate-400">
                    {project.role}
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Image Lightbox Modal (only for projects with images) */}
      {galleryProject && currentModalImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setGalleryProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
        >
          <div
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="gallery-modal-title"
                  className="text-lg font-bold tracking-tight text-slate-950"
                >
                  {galleryProject.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {galleryProject.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setGalleryProject(null)}
                className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="닫기"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4">
              <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100/80">
                <div
                  className={`flex items-center justify-center p-2 ${
                    galleryProject.imageLayout === 'portrait'
                      ? 'h-[420px] sm:h-[560px]'
                      : 'h-72 sm:h-96'
                  }`}
                >
                  <img
                    src={resolveAssetUrl(currentModalImage.src)}
                    alt={
                      currentModalImage.caption ??
                      `${galleryProject.title} 스크린샷 ${activeImageIndex + 1}`
                    }
                    className="max-h-full max-w-full rounded-lg object-contain"
                  />
                </div>

                {modalImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex(
                          (prev) => (prev - 1 + modalImages.length) % modalImages.length,
                        )
                      }
                      className="absolute top-1/2 left-3 -translate-y-1/2 cursor-pointer rounded-full border border-slate-200 bg-white/90 p-2 text-slate-700 shadow-sm transition-colors hover:bg-white"
                      aria-label="이전 이미지"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex((prev) => (prev + 1) % modalImages.length)
                      }
                      className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full border border-slate-200 bg-white/90 p-2 text-slate-700 shadow-sm transition-colors hover:bg-white"
                      aria-label="다음 이미지"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <span className="absolute right-3 bottom-3 rounded-full bg-slate-900/75 px-2.5 py-0.5 text-xs font-semibold text-white">
                      {activeImageIndex + 1} / {modalImages.length}
                    </span>
                  </>
                )}
              </div>

              {currentModalImage.caption && (
                <p className="mt-2.5 text-center text-xs font-medium text-slate-600">
                  {currentModalImage.caption}
                </p>
              )}

              {modalImages.length > 1 && (
                <div className="mt-3 flex justify-center gap-2 overflow-x-auto pb-1">
                  {modalImages.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 bg-slate-50 transition-all ${
                        galleryProject.imageLayout === 'portrait'
                          ? 'h-16 w-10'
                          : 'h-14 w-20'
                      } ${
                        idx === activeImageIndex
                          ? 'border-blue-600 ring-2 ring-blue-100'
                          : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={resolveAssetUrl(img.src)}
                        alt={img.caption ?? `썸네일 ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
