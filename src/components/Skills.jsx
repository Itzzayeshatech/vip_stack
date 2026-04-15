import { useEffect, useRef, useState } from 'react'
import { Cpu, Globe, Database, Code2, Server, Terminal } from 'lucide-react'

const skillCategories = [
  {
    title: 'Languages',
    icon: Code2,
    color: 'from-blue-500 to-cyan-400',
    skills: ['Java', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: Globe,
    color: 'from-purple-500 to-pink-400',
    skills: ['React JS', 'HTML5', 'CSS3', 'JavaScript ES6+', 'Responsive Design'],
  },
  {
    title: 'Backend & Cloud',
    icon: Server,
    color: 'from-green-500 to-emerald-400',
    skills: ['Kubernetes', 'REST APIs', 'Microservices', 'Cloud Computing'],
  },
  {
    title: 'Databases',
    icon: Database,
    color: 'from-orange-500 to-amber-400',
    skills: ['SQL', 'Unstructured Databases', 'Database Design'],
  },
  {
    title: 'DevOps & Tools',
    icon: Terminal,
    color: 'from-red-500 to-rose-400',
    skills: ['Git', 'GitHub', 'Chaos Engineering', 'Monitoring & Dashboards'],
  },
  {
    title: 'Core CS',
    icon: Cpu,
    color: 'from-cyan-500 to-teal-400',
    skills: ['Data Structures', 'Algorithms', 'Problem Solving', 'Design Thinking'],
  },
]

const certifications = [
  'Java and SQL Skill Development',
  'Unstructured Database Design',
  'Innovation and Design Thinking',
  'Enterprise Design Thinking – IBM SkillsBuild',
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

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedCard>
          <div className="text-center mb-16">
            <p className="section-subheading">What I work with</p>
            <h2 className="section-heading">
              Skills & <span className="text-gradient">Technologies</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto mt-4 leading-relaxed">
              Technologies and tools I've been working with to build robust applications
              and solve real-world problems.
            </p>
          </div>
        </AnimatedCard>

        {/* Skill Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((cat, i) => (
            <AnimatedCard key={cat.title} delay={i * 100}>
              <div className="glass-card p-6 hover:border-primary-500/20 transition-all duration-300 group h-full">
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-lg opacity-80 group-hover:opacity-100 transition-opacity`}
                  >
                    <cat.icon size={18} className="text-white" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {cat.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(skill => (
                    <span key={skill} className="skill-badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Certifications */}
        <AnimatedCard delay={200}>
          <div className="glass-card p-8 glow-border">
            <h3 className="font-display text-xl font-bold text-white mb-6 text-center">
              🏅 Certifications
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {certifications.map(cert => (
                <div
                  key={cert}
                  className="flex items-start gap-3 px-4 py-3 rounded-xl bg-dark-700/50 hover:bg-primary-500/5 transition-colors duration-200"
                >
                  <span className="text-primary-400 mt-0.5 shrink-0">✦</span>
                  <span className="text-slate-300 text-sm">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedCard>
      </div>
    </section>
  )
}
