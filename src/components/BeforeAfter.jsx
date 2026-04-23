import { useRef, useState, useCallback, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { MoveHorizontal } from 'lucide-react'

const cases = [
  {
    label: 'Preenchimento Labial',
    procedure: 'Ácido Hialurônico',
    desc: 'Volume, definição e hidratação natural dos lábios',
    before: 'https://images.unsplash.com/photo-1588516903720-8ceb67f9ef84?q=80&w=800&auto=format&fit=crop',
    after:  'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=800&auto=format&fit=crop',
  },
  {
    label: 'Toxina Botulínica',
    procedure: 'Botox',
    desc: 'Suavização de linhas de expressão com resultado natural',
    before: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    after:  'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
  },
  {
    label: 'Bioestimuladores',
    procedure: 'Colágeno Natural',
    desc: 'Firmeza, luminosidade e rejuvenescimento progressivo',
    before: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=800&auto=format&fit=crop',
    after:  'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
  },
]

function CompareSlider({ before, after, label }) {
  const [pos, setPos] = useState(50)
  const [dragging, setDragging] = useState(false)
  const containerRef = useRef(null)

  const updatePos = useCallback((clientX) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    setPos((x / rect.width) * 100)
  }, [])

  const onMouseDown = (e) => { e.preventDefault(); setDragging(true) }
  const onMouseMove = useCallback((e) => { if (dragging) updatePos(e.clientX) }, [dragging, updatePos])
  const onMouseUp   = useCallback(() => setDragging(false), [])

  const onTouchMove = useCallback((e) => {
    updatePos(e.touches[0].clientX)
  }, [updatePos])

  useEffect(() => {
    if (dragging) {
      window.addEventListener('mousemove', onMouseMove)
      window.addEventListener('mouseup', onMouseUp)
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [dragging, onMouseMove, onMouseUp])

  return (
    <div
      ref={containerRef}
      className="relative w-full h-80 md:h-96 rounded-2xl overflow-hidden cursor-col-resize select-none"
      onTouchMove={onTouchMove}
    >
      {/* After image (base) */}
      <img
        src={after}
        alt={`Depois — ${label}`}
        className="absolute inset-0 w-full h-full object-cover object-top"
        draggable={false}
      />

      {/* Before image (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${pos}%` }}
      >
        <img
          src={before}
          alt={`Antes — ${label}`}
          className="absolute inset-0 h-full object-cover object-top"
          style={{ width: containerRef.current?.offsetWidth || 400 }}
          draggable={false}
        />
        {/* Antes label */}
        <span className="absolute top-3 left-3 bg-white/90 text-[#2c2825] text-[10px] font-medium tracking-[0.2em] uppercase px-3 py-1.5 rounded-full">
          Antes
        </span>
      </div>

      {/* Depois label */}
      <span className="absolute top-3 right-3 bg-[#b8966e]/90 text-white text-[10px] font-medium tracking-[0.2em] uppercase px-3 py-1.5 rounded-full">
        Depois
      </span>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-px bg-white/80 pointer-events-none"
        style={{ left: `${pos}%` }}
      />

      {/* Drag handle */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center cursor-col-resize z-10"
        style={{ left: `${pos}%` }}
        onMouseDown={onMouseDown}
        onTouchStart={(e) => updatePos(e.touches[0].clientX)}
      >
        <MoveHorizontal size={16} className="text-[#b8966e]" />
      </div>
    </div>
  )
}

function CaseCard({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <CompareSlider
        before={item.before}
        after={item.after}
        label={item.label}
      />

      {/* Caption */}
      <div className="pt-5 px-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-3 h-px bg-[#b8966e]" />
          <span className="text-[#b8966e] text-[10px] tracking-[0.25em] uppercase font-light">
            {item.procedure}
          </span>
        </div>
        <p className="text-[#2c2825] text-sm font-medium">{item.label}</p>
        <p className="text-[#6b6560] text-xs font-light mt-0.5">{item.desc}</p>
      </div>
    </motion.div>
  )
}

export default function BeforeAfter() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section id="resultados" className="py-28 bg-white">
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
              Resultados Reais
            </span>
            <span className="w-8 h-px bg-[#b8966e]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-[#2c2825] font-light mb-6">
            Antes & <em className="italic text-[#b8966e]">Depois</em>
          </h2>
          <p className="text-[#6b6560] font-light max-w-md mx-auto leading-relaxed mb-3">
            Arraste o divisor para comparar os resultados de cada procedimento.
          </p>
          <div className="flex items-center justify-center gap-2 text-[#8b7d74] text-xs">
            <MoveHorizontal size={13} />
            <span className="tracking-wide font-light">Arraste para comparar</span>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <CaseCard key={c.label} item={c} index={i} />
          ))}
        </div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-[#8b7d74] text-xs mt-12 font-light tracking-wide"
        >
          * Resultados individuais podem variar. Todos os procedimentos são realizados por profissional habilitada.
        </motion.p>
      </div>
    </section>
  )
}
