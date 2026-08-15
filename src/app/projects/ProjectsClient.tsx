'use client'

import { Fragment, useMemo, useState } from 'react'
import { ArrowRight, Code2, Filter, GraduationCap, Search, X } from 'lucide-react'
import { projects } from '@/data/project'
import { projectSlug } from '@/lib/seo'
import Link from 'next/link'

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI' },
  { id: 'web', label: 'Web Apps' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'automation', label: 'Automation' },
  { id: 'dsa', label: 'DSA' },
  { id: 'oop', label: 'OOP' },
  { id: 'pf', label: 'Programming Fundamentals' },
  { id: 'db', label: 'Database' },
]

const ProjectsClient = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [query, setQuery] = useState('')

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase()

    return projects.filter((p) => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory
      if (!matchesCategory) return false
      if (!q) return true

      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.fullDescription.toLowerCase().includes(q) ||
        p.techStack.some((tech) => tech.toLowerCase().includes(q))
      )
    })
  }, [activeCategory, query])

  return (
    <div className="min-h-screen bg-background pt-20 sm:pt-10">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-accent/5 blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto max-w-6xl px-4 py-12">
      

        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
            <Code2 className="h-4 w-4" />
            All Projects
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            My{' '}
            <span className="text-gradient">Projects</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            A complete collection of my work, from AI-powered automation tools to full-stack web applications.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mx-auto mb-8 max-w-xl">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects by name, description, or tech..."
              className="w-full rounded-full border border-white/10 bg-white/5 py-3 pl-11 pr-11 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/50"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-accent text-background'
                  : 'border border-white/10 bg-white/5 text-muted-foreground hover:text-foreground'
              }`}
            >
              {category.id === 'all' && <Filter className="h-3.5 w-3.5" />}
              {category.label}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="mb-6 text-center text-sm text-muted-foreground">
          {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} found
        </p>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="mx-auto mb-12 max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
            <p className="mb-1 text-foreground">No projects match your search.</p>
            <p className="text-sm text-muted-foreground">Try a different keyword or category.</p>
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <Fragment key={project.title}>
              <Link
                href={`/projects/${projectSlug(project.title)}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_40px_rgba(0,255,136,0.1)]"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Image */}
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} — ${project.description}`}
                    loading={index < 6 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="p-5">
                  <span className="mb-2 inline-block rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium uppercase tracking-wider text-accent">
                    {project.category}
                  </span>
                  <h3 className="mb-2 text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech stack preview */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-muted-foreground">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </Link>

              {/* FYP banner — shown once, right after the 6th project card */}
              {index === 5 && (
                <Link
                  href="/hygieia"
                  className="group relative col-span-full overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/10 via-white/5 to-background p-6 transition-all duration-300 hover:border-accent/60 hover:shadow-[0_0_50px_rgba(0,255,136,0.15)] sm:p-8"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
                  <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-accent/20 bg-accent/10">
                        <img
                          src="/fyp/screenshots/logo.webp"
                          alt="Hygieia logo"
                          className="h-full w-full object-contain p-2"
                        />
                      </div>
                      <div>
                        <span className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-accent">
                          <GraduationCap className="h-3.5 w-3.5" />
                          Final Year Project
                        </span>
                        <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-accent">
                          Hygieia — 10-Microservice Healthcare Platform
                        </h3>
                        <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                          AI-driven diagnostics, a LangGraph medical chatbot, and Fitbit-integrated fitness tracking. See the full architecture, screenshots, and poster.
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-transform group-hover:translate-x-1">
                      Explore Hygieia
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProjectsClient
