import { Heart, Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left - copyright */}
          <div className="flex items-center gap-1 text-slate-500 text-sm">
            <span>© {new Date().getFullYear()} Ayesha Siddiqa. Built with</span>
            <Heart size={14} className="text-red-400 mx-1 animate-pulse" />
            <span>using React & Tailwind CSS</span>
          </div>

          {/* Center - socials */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Itzzayeshatech"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-slate-500 hover:text-primary-400 hover:bg-dark-700 transition-all duration-200"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/ayesha-siddiqa-58678534a"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-slate-500 hover:text-primary-400 hover:bg-dark-700 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:itzzsiddique@gmail.com"
              className="p-2.5 rounded-lg text-slate-500 hover:text-primary-400 hover:bg-dark-700 transition-all duration-200"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Right - back to top */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary-400 transition-colors group"
            aria-label="Scroll to top"
          >
            Back to top
            <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  )
}
