import { useEffect, useState } from 'react'
import { ArrowDown, Mail, FileDown, Github, Linkedin, Sparkles } from 'lucide-react'

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-400/8 rounded-full blur-[100px] animate-pulse delay-1000" />

      {/* Floating orbs */}
      <div className="absolute top-20 right-20 w-2 h-2 bg-primary-400 rounded-full animate-float opacity-60" />
      <div className="absolute top-40 left-[15%] w-1.5 h-1.5 bg-cyan-300 rounded-full animate-float delay-1000 opacity-40" />
      <div className="absolute bottom-32 right-[30%] w-2.5 h-2.5 bg-primary-300 rounded-full animate-float delay-500 opacity-50" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div
          className={`transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-8 hover:bg-primary-500/15 transition-colors">
            <Sparkles size={14} className="animate-pulse" />
            Open to Internship Opportunities
          </div>

          {/* Name */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.1]">
            Hi, I&apos;m{' '}
            <span className="text-gradient">Ayesha</span>
            <br />
            <span className="text-gradient">Siddiqa</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-4 font-light">
            Full Stack Developer &middot; Chaos Engineering Enthusiast
          </p>
          <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto mb-10 leading-relaxed">
            Information Science student skilled in Java, DSA, and Full Stack Development,
            with hands-on experience in building web applications and chaos engineering
            projects using Kubernetes.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a
              href="#contact"
              onClick={e => {
                e.preventDefault()
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-primary text-base"
            >
              <Mail size={18} />
              Contact Me
            </a>
            <a
              href="/Ayesha_Siddiqa_Resume.pdf"
              download
              className="btn-outline text-base"
            >
              <FileDown size={18} />
              Download Resume
            </a>
          </div>

          {/* Social */}
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://github.com/Itzzayeshatech"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-dark-800/50 border border-white/5 text-slate-500 hover:text-primary-400 hover:border-primary-500/30 hover:bg-primary-500/5 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/ayesha-siddiqa-58678534a"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-dark-800/50 border border-white/5 text-slate-500 hover:text-primary-400 hover:border-primary-500/30 hover:bg-primary-500/5 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:itzzsiddique@gmail.com"
              className="p-3 rounded-xl bg-dark-800/50 border border-white/5 text-slate-500 hover:text-primary-400 hover:border-primary-500/30 hover:bg-primary-500/5 transition-all duration-300"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a
            href="#about"
            onClick={e => {
              e.preventDefault()
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="text-slate-600 hover:text-primary-400 transition-colors"
            aria-label="Scroll to about section"
          >
            <ArrowDown size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
