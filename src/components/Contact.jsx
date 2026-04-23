import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Phone, Clock, MessageCircle, Send } from 'lucide-react'
import { WHATSAPP, PHONE, PHONE_DISPLAY } from '../constants'

const info = [
  { icon: MapPin, label: 'Endereço', value: 'Rua das Orquídeas, 420 — Jardins, São Paulo — SP' },
  { icon: Phone, label: 'Telefone / WhatsApp', value: PHONE_DISPLAY },
  { icon: Clock, label: 'Horário', value: 'Seg–Sex 9h–19h · Sáb 9h–14h' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = encodeURIComponent(
      `Olá! Me chamo ${form.name}.\nTelefone: ${form.phone}\nInteresse: ${form.service}\n${form.message}`
    )
    window.open(`https://wa.me/${PHONE}?text=${msg}`, '_blank')
    setSent(true)
  }

  return (
    <section id="contato" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#b8966e]" />
            <span className="text-[#b8966e] text-xs tracking-[0.3em] uppercase font-light">
              Contato & Localização
            </span>
            <span className="w-8 h-px bg-[#b8966e]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-[#2c2825] font-light">
            Agende sua <em className="italic text-[#b8966e]">avaliação</em>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left — Form + Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-10"
          >
            {/* Info items */}
            <div className="space-y-6">
              {info.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl border border-[#b8966e]/30 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-[#b8966e]" />
                  </div>
                  <div>
                    <div className="text-[#8b7d74] text-xs tracking-wide uppercase font-light mb-0.5">
                      {label}
                    </div>
                    <div className="text-[#2c2825] text-sm font-light">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp button */}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-4 rounded-xl bg-[#25d366] text-white text-sm font-medium hover:bg-[#20bb5a] hover:-translate-y-0.5 transition-all duration-300 w-fit"
            >
              <MessageCircle size={18} />
              Iniciar conversa no WhatsApp
            </a>

            {/* Divider */}
            <div className="h-px bg-[#e8e0d8]" />

            {/* Form */}
            {!sent ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif text-xl text-[#2c2825] font-light mb-6">
                  Ou envie uma mensagem
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#8b7d74] text-xs tracking-wide uppercase mb-2 font-light">
                      Nome
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#e8e0d8] text-[#2c2825] text-sm font-light bg-[#faf8f5] focus:outline-none focus:border-[#b8966e] transition-colors"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  <div>
                    <label className="block text-[#8b7d74] text-xs tracking-wide uppercase mb-2 font-light">
                      WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#e8e0d8] text-[#2c2825] text-sm font-light bg-[#faf8f5] focus:outline-none focus:border-[#b8966e] transition-colors"
                      placeholder="(31) 9 0000-0000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[#8b7d74] text-xs tracking-wide uppercase mb-2 font-light">
                    Procedimento de Interesse
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#e8e0d8] text-[#2c2825] text-sm font-light bg-[#faf8f5] focus:outline-none focus:border-[#b8966e] transition-colors"
                  >
                    <option value="">Selecione...</option>
                    <option>Toxina Botulínica</option>
                    <option>Preenchimento Facial</option>
                    <option>Contorno Mandibular</option>
                    <option>Bioestimuladores de Colágeno</option>
                    <option>Harmonização Completa</option>
                    <option>Consulta Inicial (Avaliação)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#8b7d74] text-xs tracking-wide uppercase mb-2 font-light">
                    Mensagem (opcional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#e8e0d8] text-[#2c2825] text-sm font-light bg-[#faf8f5] focus:outline-none focus:border-[#b8966e] transition-colors resize-none"
                    placeholder="Conte um pouco sobre seu objetivo..."
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-2.5 px-8 py-3.5 rounded-full gold-gradient text-white text-sm font-medium hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#b8966e]/30 transition-all duration-300"
                >
                  <Send size={15} />
                  Enviar via WhatsApp
                </button>
              </form>
            ) : (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-[#b8966e]/10 flex items-center justify-center mx-auto mb-4">
                  <MessageCircle size={24} className="text-[#b8966e]" />
                </div>
                <p className="text-[#2c2825] font-light">
                  Mensagem enviada! Aguarde nosso retorno no WhatsApp.
                </p>
              </div>
            )}
          </motion.div>

          {/* Right — Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden border border-[#e8e0d8] h-[500px] lg:h-auto min-h-[400px]"
          >
            <iframe
              title="Localização Clínica"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.7!2d-46.66!3d-23.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDM0JzEyLjAiUyA0NsKwMzknMzYuMCJX!5e0!3m2!1spt-BR!2sbr!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(20%) contrast(95%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
