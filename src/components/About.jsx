import { useEffect, useRef, useState } from 'react'
import { GraduationCap, Briefcase, Calendar, MapPin, Award } from 'lucide-react'

const education = [
  {
    degree: 'Bachelor of Engineering in Information Science',
    institution: 'Sambhram Institute of Technology',
    year: '2023 – 2027',
    score: 'CGPA: 8.62',
    note: 'Active participant in tech clubs',
  },
  {
    degree: 'Higher Secondary (PCMB)',
    institution: 'Karnataka State Board',
    year: '2021 – 2023',
    score: 'Percentage: 87%',
    note: 'Merit award for academic excellence',
  },
  {
    degree: 'Secondary School (SSLC)',
    institution: 'Karnataka State Board',
    year: '2021',
    score: 'Percentage: 85.92%',
    note: null,
  },
]

const experience = [
  {
    role: 'Chaos Engineering Developer',
    company: 'Self-Employed',
    period: 'Feb 2026 – Present',
    description:
      'Developed innovative solutions to enhance system robustness in cloud environments.',
    points: [
      'Developed chaos engineering framework for Kubernetes microservices to enhance system robustness',
      'Automated fault injection and recovery processes, boosting reliability and minimizing downtime',
      'Integrated monitoring and dashboards for real-time observability and detailed tracing',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Self-Employed',
    period: 'Jan 2026 – Present',
    description: null,
    points: [
      'Built a full-stack web app to analyze GitHub profiles and repositories using REST APIs',
      'Designed a responsive interface with HTML, CSS & JavaScript',
      'Visualized user data for placement readiness and insights',
    ],
  },
]

function AnimatedCard({ children, delay = 0 }) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setShow(true) },
      { threshold: 0.15 }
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

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      {/* Accent glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedCard>
          <div className="text-center mb-16">
            <p className="section-subheading">Get to know me</p>
            <h2 className="section-heading">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto mt-4 leading-relaxed">
              A passionate Information Science student from Bengaluru, India, driven by
              a love for building resilient systems and beautiful web experiences.
            </p>
          </div>
        </AnimatedCard>

        {/* Quick Info */}
        <AnimatedCard delay={100}>
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {[
              { icon: MapPin, label: 'Bengaluru, India' },
              { icon: GraduationCap, label: 'B.E. in ISE, 2027' },
              { icon: Briefcase, label: 'Seeking Internship' },
              { icon: Award, label: 'CGPA 8.62' },
            ].map(item => (
              <div
                key={item.label}
                className="flex items-center gap-2 px-4 py-2.5 glass-card rounded-xl text-sm"
              >
                <item.icon size={16} className="text-primary-400 shrink-0" />
                <span className="text-slate-300">{item.label}</span>
              </div>
            ))}
          </div>
        </AnimatedCard>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Education */}
          <AnimatedCard delay={200}>
            <div>
              <div className="flex items-center gap-3 mb-8">
                <span className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400">
                  <GraduationCap size={20} />
                </span>
                <h3 className="font-display text-2xl font-bold text-white">Education</h3>
              </div>
              <div className="space-y-6 border-l-2 border-dark-600 pl-6 relative">
                {education.map((ed, i) => (
                  <div key={i} className="relative">
                    <div className="timeline-dot" />
                    <div className="glass-card p-5 hover:border-primary-500/20 transition-colors duration-300">
                      <h4 className="font-semibold text-white text-sm md:text-base">{ed.degree}</h4>
                      <p className="text-primary-400 text-sm mt-1">{ed.institution}</p>
                      <div className="flex flex-wrap gap-3 mt-3">
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                          <Calendar size={12} /> {ed.year}
                        </span>
                        <span className="text-xs font-semibold text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded-md">
                          {ed.score}
                        </span>
                      </div>
                      {ed.note && (
                        <p className="text-slate-500 text-xs mt-2 italic">✦ {ed.note}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedCard>

          {/* Experience */}
          <AnimatedCard delay={350}>
            <div>
              <div className="flex items-center gap-3 mb-8">
                <span className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400">
                  <Briefcase size={20} />
                </span>
                <h3 className="font-display text-2xl font-bold text-white">Experience</h3>
              </div>
              <div className="space-y-6 border-l-2 border-dark-600 pl-6 relative">
                {experience.map((exp, i) => (
                  <div key={i} className="relative">
                    <div className="timeline-dot" />
                    <div className="glass-card p-5 hover:border-primary-500/20 transition-colors duration-300">
                      <h4 className="font-semibold text-white text-sm md:text-base">{exp.role}</h4>
                      <p className="text-primary-400 text-sm mt-1">{exp.company}</p>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-400 mt-2">
                        <Calendar size={12} /> {exp.period}
                      </span>
                      {exp.description && (
                        <p className="text-slate-400 text-sm mt-3">{exp.description}</p>
                      )}
                      <ul className="mt-3 space-y-2">
                        {exp.points.map((p, j) => (
                          <li key={j} className="text-slate-400 text-sm flex gap-2">
                            <span className="text-primary-500 mt-1 shrink-0">▹</span>
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedCard>
        </div>
      </div>
    </section>
  )
}
