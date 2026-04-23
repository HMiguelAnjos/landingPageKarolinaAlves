import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Sparkles, Droplets, Circle, Zap } from 'lucide-react'

const services = [
  {
    icon: Sparkles,
    name: 'Toxina Botulínica',
    tagline: 'Botox',
    description:
      'Suaviza linhas de expressão e rugas de forma natural, preservando a expressividade do rosto. Resultado que dura até 6 meses.',
    benefit: 'Rejuvenescimento sem cirurgia',
    color: 'from-[#f5ece6] to-[#faf8f5]',
  },
  {
    icon: Droplets,
    name: 'Preenchimento Facial',
    tagline: 'Ácido Hialurônico',
    description:
      'Restaura volume, hidrata e define estruturas faciais com precisão milimétrica. Resultados imediatos e duradouros.',
    benefit: 'Volumização e definição',
    color: 'from-[#f0ede9] to-[#faf8f5]',
  },
  {
    icon: Circle,
    name: 'Contorno Mandibular',
    tagline: 'Definição facial',
    description:
      'Cria harmonia entre maxilar e mandíbula, afinando e definindo o contorno do rosto para um perfil mais elegante.',
    benefit: 'Perfil harmonioso e definido',
    color: 'from-[#f5ece6] to-[#faf8f5]',
  },
  {
    icon: Zap,
    name: 'Bioestimuladores',
    tagline: 'Colágeno natural',
    description:
      'Estimula a produção de colágeno e elastina de forma progressiva, para uma pele mais firme, jovem e luminosa.',
    benefit: 'Firmeza e luminosidade',
    color: 'from-[#f0ede9] to-[#faf8f5]',
  },
]

function ServiceCard({ service, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = service.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      className={`group relative bg-gradient-to-br ${service.color} rounded-2xl p-8 border border-[#e8e0d8] hover:border-[#b8966e]/40 hover:shadow-xl hover:shadow-[#b8966e]/8 hover:-translate-y-1 transition-all duration-400`}
    >
      {/* Number */}
      <span className="absolute top-6 right-8 font-serif text-5xl text-[#b8966e]/10 font-light select-none">
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-white border border-[#b8966e]/20 flex items-center justify-center mb-6 group-hover:bg-[#b8966e] group-hover:border-[#b8966e] transition-all duration-300">
        <Icon size={20} className="text-[#b8966e] group-hover:text-white transition-colors duration-300" />
      </div>

      {/* Tagline */}
      <span className="text-[#b8966e] text-[10px] tracking-[0.3em] uppercase font-light">
        {service.tagline}
      </span>

      {/* Name */}
      <h3 className="font-serif text-2xl text-[#2c2825] font-light mt-2 mb-4">
        {service.name}
      </h3>

      {/* Description */}
      <p className="text-[#6b6560] text-sm leading-relaxed font-light mb-6">
        {service.description}
      </p>

      {/* Benefit pill */}
      <div className="inline-flex items-center gap-2">
        <span className="w-3 h-px bg-[#b8966e]" />
        <span className="text-[#2c2825] text-xs font-light tracking-wide">
          {service.benefit}
        </span>
      </div>
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section id="servicos" className="py-28 bg-[#faf8f5]">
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
              Procedimentos
            </span>
            <span className="w-8 h-px bg-[#b8966e]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-[#2c2825] font-light mb-6">
            Harmonização que{' '}
            <em className="italic text-[#b8966e]">transforma</em>
          </h2>
          <p className="text-[#6b6560] font-light max-w-xl mx-auto leading-relaxed">
            Cada procedimento é personalizado para realçar os seus melhores
            atributos, com foco em resultados naturais e seguros.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <ServiceCard key={s.name} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
