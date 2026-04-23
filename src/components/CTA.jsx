import { motion } from 'framer-motion'
import { MessageCircle, Calendar } from 'lucide-react'
import { WHATSAPP } from '../constants'

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background — mulher em ambiente premium de estética */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069&auto=format&fit=crop')",
        }}
      />
      {/* Overlay escuro elegante */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(28,24,21,0.92) 0%, rgba(28,24,21,0.78) 50%, rgba(44,40,37,0.70) 100%)',
        }}
      />

      {/* Decorative circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-[#b8966e]/8 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-[#b8966e]/4 pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[#b8966e]/20 border border-[#b8966e]/40 rounded-full px-5 py-2 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#b8966e] animate-pulse" />
          <span className="text-[#d4b896] text-xs tracking-[0.25em] uppercase font-light">
            Vagas limitadas — Maio / Junho 2025
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-4xl md:text-6xl text-white font-light leading-tight mb-6"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}
        >
          Comece sua{' '}
          <em className="italic text-[#d4b896]">transformação</em>
          <br />
          hoje mesmo
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/70 font-light text-base leading-relaxed mb-12 max-w-lg mx-auto"
        >
          Agende sua avaliação e descubra o plano de harmonização
          ideal para realçar a sua beleza com naturalidade e segurança.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#contato"
            className="flex items-center justify-center gap-2.5 px-10 py-4 text-sm font-medium tracking-widest uppercase rounded-full gold-gradient text-white hover:shadow-2xl hover:shadow-[#b8966e]/40 hover:-translate-y-0.5 transition-all duration-300"
          >
            <Calendar size={16} />
            Agendar sua Avaliação
          </a>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 px-8 py-4 text-sm font-light tracking-wide rounded-full border border-white/30 text-white hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300"
          >
            <MessageCircle size={16} />
            Falar no WhatsApp
          </a>
        </motion.div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-14 flex flex-wrap justify-center gap-8 text-white/40 text-xs tracking-widest uppercase"
        >
          {['Agenda Exclusiva', 'Sem Compromisso', 'Sigilo Garantido', 'Atendimento Premium'].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-[#b8966e]" />
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
