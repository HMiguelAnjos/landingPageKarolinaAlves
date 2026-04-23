import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, BookOpen, Shield } from 'lucide-react'

const credentials = [
  { icon: Award, text: 'Especialista em Harmonização Facial' },
  { icon: BookOpen, text: 'Pós-graduada em Estética Avançada' },
  { icon: Shield, text: 'Membro da SBOE — Soc. Brasileira de Odontologia Estética' },
]

function FadeIn({ children, delay = 0, direction = 'up' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 30 : 0,
      x: direction === 'left' ? -30 : direction === 'right' ? 30 : 0,
    },
    visible: { opacity: 1, y: 0, x: 0 },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={variants}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="sobre" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image column */}
          <FadeIn direction="left">
            <div className="relative">
              {/* Gold accent frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border border-[#b8966e]/30 rounded-2xl" />

              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#b8966e]/10">
                <img
                  src="/karolina.jpg"
                  alt="Dra. Karolina Alves"
                  className="w-full h-[580px] object-cover object-top"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2c2825]/30 to-transparent" />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                  <Award size={20} className="text-white" />
                </div>
                <div>
                  <div className="font-serif text-[#2c2825] text-base font-medium">
                    Certificada
                  </div>
                  <div className="text-[#b8966e] text-xs tracking-wide">
                    ANVISA & CFO
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Text column */}
          <div className="space-y-8">
            <FadeIn delay={0.1}>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-8 h-px bg-[#b8966e]" />
                <span className="text-[#b8966e] text-xs tracking-[0.3em] uppercase font-light">
                  Sobre a Especialista
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2 className="font-serif text-4xl md:text-5xl text-[#2c2825] font-light leading-tight">
                Dra. Karolina Alves
              </h2>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-[#6b6560] leading-relaxed font-light text-base">
                Com mais de 8 anos dedicados à harmonização facial, a Dra. Karolina
                combina domínio técnico e sensibilidade estética para criar
                resultados que respeitam e realçam a beleza única de cada paciente.
              </p>
            </FadeIn>

            <FadeIn delay={0.35}>
              <p className="text-[#6b6560] leading-relaxed font-light text-base">
                Formada pela Universidade de São Paulo e com especializações em
                Paris e Nova York, traz para cada atendimento o que há de mais
                moderno em técnicas de bioestimulação, preenchimento e toxina
                botulínica.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="space-y-4 pt-2">
                {credentials.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-full border border-[#b8966e]/40 flex items-center justify-center flex-shrink-0">
                      <Icon size={15} className="text-[#b8966e]" />
                    </div>
                    <span className="text-[#2c2825] text-sm font-light">{text}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.5}>
              <a
                href="#contato"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#b8966e] border-b border-[#b8966e]/40 pb-0.5 hover:border-[#b8966e] transition-colors duration-300 mt-4"
              >
                Agendar consulta
                <span className="text-base">→</span>
              </a>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
