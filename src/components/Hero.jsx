import { motion } from 'framer-motion'
import { MessageCircle, ChevronDown } from 'lucide-react'
import { WHATSAPP } from '../constants'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop')",
        }}
      />

      {/* Overlay — mais denso no centro/texto para garantir legibilidade */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(160deg, rgba(28,24,22,0.82) 0%, rgba(28,24,22,0.72) 45%, rgba(44,40,37,0.55) 100%)'
      }} />

      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Pre-headline tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <span className="w-8 h-px bg-[#d4b896]" />
          <span className="text-[#d4b896] text-xs tracking-[0.35em] uppercase font-light">
            Harmonização Facial Especializada
          </span>
          <span className="w-8 h-px bg-[#d4b896]" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-light leading-[1.1] mb-6"
          style={{ textShadow: '0 2px 24px rgba(0,0,0,0.35)' }}
        >
          Realce sua{' '}
          <em className="italic text-[#d4b896]">beleza</em>
          <br />
          com naturalidade
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="text-white/90 text-base md:text-lg font-light tracking-wide max-w-xl mx-auto mb-12 leading-relaxed"
          style={{ textShadow: '0 1px 12px rgba(0,0,0,0.4)' }}
        >
          Procedimentos estéticos faciais com técnica avançada, segurança clínica
          e resultados que preservam a sua essência.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#contato"
            className="px-10 py-4 text-sm font-medium tracking-widest uppercase rounded-full gold-gradient text-white hover:shadow-xl hover:shadow-[#b8966e]/30 hover:-translate-y-0.5 transition-all duration-300"
          >
            Agende sua Avaliação
          </a>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-8 py-4 text-sm font-light tracking-wide rounded-full border border-white/50 text-white hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto border-t border-white/20 pt-10"
        >
          {[
            { value: '8+', label: 'Anos de Experiência' },
            { value: '2k+', label: 'Pacientes Atendidas' },
            { value: '98%', label: 'Satisfação' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-3xl text-[#d4b896] font-light">{stat.value}</div>
              <div className="text-white/75 text-xs tracking-wide mt-1 font-light">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown size={24} className="text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  )
}
