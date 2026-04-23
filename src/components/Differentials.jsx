import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Heart, Microscope, Leaf, Crown } from 'lucide-react'

const items = [
  {
    icon: Heart,
    title: 'Atendimento Personalizado',
    desc: 'Cada paciente recebe um plano exclusivo. Escutamos, avaliamos e desenhamos o tratamento ideal para o seu rosto e objetivos.',
  },
  {
    icon: Microscope,
    title: 'Técnicas de Vanguarda',
    desc: 'Utilizamos os protocolos mais modernos, materiais premium e equipamentos de última geração para resultados superiores.',
  },
  {
    icon: Leaf,
    title: 'Resultados Naturais',
    desc: 'Nossa filosofia é realçar sua beleza natural, jamais alterá-la. Discrição e harmonia são nossa assinatura.',
  },
  {
    icon: Crown,
    title: 'Ambiente Premium',
    desc: 'Uma clínica pensada para oferecer conforto, privacidade e sofisticação do primeiro ao último momento da sua visita.',
  },
]

export default function Differentials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section className="py-28 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative order-2 lg:order-1"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden h-52">
                  <img
                    src="https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=600&auto=format&fit=crop"
                    alt="Clínica premium"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-36">
                  <img
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600&auto=format&fit=crop"
                    alt="Procedimento estético"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-2xl overflow-hidden h-36">
                  <img
                    src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=600&auto=format&fit=crop"
                    alt="Tratamento facial"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-52">
                  <img
                    src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=600&auto=format&fit=crop"
                    alt="Resultado harmonização"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full border border-[#b8966e]/20 pointer-events-none" />
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-[#b8966e]/8 pointer-events-none" />
          </motion.div>

          {/* Text side */}
          <div className="order-1 lg:order-2">
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-[#b8966e]" />
                <span className="text-[#b8966e] text-xs tracking-[0.3em] uppercase font-light">
                  Por que nos escolher
                </span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#2c2825] font-light mb-4">
                Uma experiência{' '}
                <em className="italic text-[#b8966e]">única</em>
              </h2>
              <p className="text-[#6b6560] font-light mb-14 leading-relaxed">
                Da consulta ao resultado, cada detalhe é pensado para oferecer
                uma experiência que vai além do procedimento.
              </p>
            </motion.div>

            <div className="space-y-8">
              {items.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex gap-5"
                  >
                    <div className="w-11 h-11 rounded-xl border border-[#b8966e]/30 flex items-center justify-center flex-shrink-0 bg-white">
                      <Icon size={18} className="text-[#b8966e]" />
                    </div>
                    <div>
                      <h3 className="text-[#2c2825] font-medium text-base mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-[#6b6560] text-sm font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
