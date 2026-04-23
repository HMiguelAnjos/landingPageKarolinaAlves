import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    name: 'Ana Carvalho',
    age: '34 anos',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    text: 'A Dra. Karolina transformou minha relação com o espelho. Fiz preenchimento e botox, e o resultado ficou tão natural que meu marido demorou duas semanas para perceber algo diferente — só notou que eu estava "mais descansada e bonita".',
    procedure: 'Botox + Preenchimento',
  },
  {
    name: 'Fernanda Oliveira',
    age: '29 anos',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop',
    text: 'Profissionalismo impecável desde a primeira consulta. A doutora explicou cada etapa, tirou todas as minhas dúvidas e o atendimento foi completamente personalizado para o meu rosto. Me sinto mais confiante do que nunca.',
    procedure: 'Contorno Mandibular',
  },
  {
    name: 'Juliana Martins',
    age: '42 anos',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
    text: 'Após os bioestimuladores, minha pele ganhou uma firmeza e luminosidade que eu não via há anos. Resultado progressivo, natural e absolutamente incrível. O ambiente da clínica transmite muita tranquilidade.',
    procedure: 'Bioestimuladores de Colágeno',
  },
  {
    name: 'Camila Ramos',
    age: '38 anos',
    photo: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=200&auto=format&fit=crop',
    text: 'Sempre tive medo de ficar com resultado artificial. A Dra. Karolina me convenceu ao contrário — meu rosto ficou mais bonito sendo ainda o meu rosto. A naturalidade dos resultados é o que mais me encantou.',
    procedure: 'Harmonização Facial Completa',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  return (
    <section id="depoimentos" className="py-28 bg-[#2c2825] overflow-hidden">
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
              Depoimentos
            </span>
            <span className="w-8 h-px bg-[#b8966e]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-white font-light mb-6">
            O que dizem nossas{' '}
            <em className="italic text-[#b8966e]">pacientes</em>
          </h2>
        </motion.div>

        {/* Testimonial slider */}
        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-10 md:p-14 text-center"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-8">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className="fill-[#b8966e] text-[#b8966e]" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-serif text-xl md:text-2xl text-white font-light leading-relaxed italic mb-10">
                "{testimonials[current].text}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                <img
                  src={testimonials[current].photo}
                  alt={testimonials[current].name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#b8966e]/40"
                />
                <div className="text-left">
                  <div className="text-white font-medium text-sm">
                    {testimonials[current].name}
                  </div>
                  <div className="text-[#8b7d74] text-xs mt-0.5">
                    {testimonials[current].age} · {testimonials[current].procedure}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-[#b8966e] hover:text-[#b8966e] transition-all duration-300"
              aria-label="Anterior"
            >
              <ChevronLeft size={16} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-6 h-1.5 bg-[#b8966e]'
                      : 'w-1.5 h-1.5 bg-white/25 hover:bg-white/40'
                  }`}
                  aria-label={`Depoimento ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-[#b8966e] hover:text-[#b8966e] transition-all duration-300"
              aria-label="Próximo"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Grid previews below */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setCurrent(i)}
              className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                i === current
                  ? 'border-[#b8966e]/60 bg-white/8'
                  : 'border-white/8 bg-white/3 opacity-50 hover:opacity-70'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <img
                  src={t.photo}
                  alt={t.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-white text-xs font-light">{t.name}</span>
              </div>
              <p className="text-[#8b7d74] text-xs leading-relaxed line-clamp-2 font-light">
                {t.text}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
