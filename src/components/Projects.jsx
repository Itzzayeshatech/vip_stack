import { useEffect, useRef, useState } from 'react'
import { ExternalLink, Github, Layers, Zap } from 'lucide-react'

const projects = [
  {
    title: 'Chaos Engineering Framework',
    description:
      'A comprehensive chaos engineering framework for Kubernetes microservices designed to enhance system robustness in cloud environments. Automates fault injection and recovery processes, with integrated monitoring dashboards for real-time observability and detailed tracing.',
    tech: ['Kubernetes', 'Microservices', 'Monitoring', 'Cloud'],
    icon: Zap,
    gradient: 'from-red-500/20 to-orange-500/20',
    borderHover: 'hover:border-red-500/30',
    iconColor: 'text-red-400',
    github: 'https://github.com/Itzzayeshatech',
    live: null,
  },
  {
    title: 'GitHub Profile Analyzer',
    description:
      'A full-stack web application that analyzes GitHub profiles and repositories using REST APIs. Features a responsive interface built with HTML, CSS & JavaScript that visualizes user data for placement readiness and actionable insights.',
    tech: ['HTML', 'CSS', 'JavaScript', 'REST APIs', 'GitHub API'],
    icon: Layers,
    gradient: 'from-primary-500/20 to-blue-500/20',
    borderHover: 'hover:border-primary-500/30',
    iconColor: 'text-primary-400',
    github: 'https://github.com/Itzzayeshatech',
    live: null,
  },
]

function AnimatedCard({ children, delay = 0 }) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setShow(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedCard>
          <div className="text-center mb-16">
            <p className="section-subheading">What I&apos;ve built</p>
            <h2 className="section-heading">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto mt-4 leading-relaxed">
              Hands-on projects that showcase my skills in full-stack development,
              cloud engineering, and problem solving.
            </p>
          </div>
        </AnimatedCard>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <AnimatedCard key={project.title} delay={i * 150}>
              <div
                className={`glass-card p-8 h-full flex flex-col group ${project.borderHover} transition-all duration-300 hover:shadow-2xl hover:shadow-black/20 hover:-translate-y-1`}
              >
                {/* Icon + Title */}
                <div className="flex items-start gap-4 mb-5">
                  <span
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center shrink-0 border border-white/5`}
                  >
                    <project.icon size={22} className={project.iconColor} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-primary-300 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map(t => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-medium bg-dark-700/80 text-slate-400 rounded-md border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-primary-400 transition-colors"
                    >
                      <Github size={16} />
                      Source Code
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-primary-400 transition-colors"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  )
}
