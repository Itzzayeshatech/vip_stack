import { useEffect, useRef, useState } from 'react'
import { Send, Mail, MapPin, Phone, Github, Linkedin } from 'lucide-react'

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

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = e => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedCard>
          <div className="text-center mb-16">
            <p className="section-subheading">Let&apos;s Connect</p>
            <h2 className="section-heading">
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto mt-4 leading-relaxed">
              I&apos;m always open to discussing new opportunities, projects, or
              just having a friendly chat about technology.
            </p>
          </div>
        </AnimatedCard>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Contact Info */}
          <AnimatedCard delay={100}>
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-card p-6">
                <h3 className="font-display text-lg font-semibold text-white mb-6">
                  Contact Information
                </h3>
                <div className="space-y-5">
                  <a
                    href="mailto:itzzsiddique@gmail.com"
                    className="flex items-center gap-4 text-slate-400 hover:text-primary-400 transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 group-hover:bg-primary-500/20 transition-colors shrink-0">
                      <Mail size={18} />
                    </span>
                    <div>
                      <p className="text-xs text-slate-500">Email</p>
                      <p className="text-sm">itzzsiddique@gmail.com</p>
                    </div>
                  </a>
                  <a
                    href="tel:+918147035253"
                    className="flex items-center gap-4 text-slate-400 hover:text-primary-400 transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 group-hover:bg-primary-500/20 transition-colors shrink-0">
                      <Phone size={18} />
                    </span>
                    <div>
                      <p className="text-xs text-slate-500">Phone</p>
                      <p className="text-sm">+91 8147035253</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 shrink-0">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <p className="text-xs text-slate-500">Location</p>
                      <p className="text-sm">Bengaluru, India 560097</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="glass-card p-6">
                <h3 className="font-display text-lg font-semibold text-white mb-4">
                  Follow Me
                </h3>
                <div className="flex gap-3">
                  <a
                    href="https://github.com/Itzzayeshatech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-dark-700/50 border border-white/5 text-slate-400 hover:text-white hover:border-primary-500/30 hover:bg-primary-500/5 transition-all duration-300 text-sm"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ayesha-siddiqa-58678534a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-dark-700/50 border border-white/5 text-slate-400 hover:text-white hover:border-primary-500/30 hover:bg-primary-500/5 transition-all duration-300 text-sm"
                  >
                    <Linkedin size={16} />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </AnimatedCard>

          {/* Contact Form */}
          <AnimatedCard delay={250}>
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="glass-card p-8 glow-border">
                <div className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-all duration-200 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-all duration-200 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full px-4 py-3 rounded-xl bg-dark-700/50 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-all duration-200 text-sm resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center text-base">
                    <Send size={18} />
                    {submitted ? 'Message Sent! ✓' : 'Send Message'}
                  </button>
                  {submitted && (
                    <p className="text-center text-primary-400 text-sm animate-fade-in">
                      Thank you! I&apos;ll get back to you soon.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </AnimatedCard>
        </div>
      </div>
    </section>
  )
}
