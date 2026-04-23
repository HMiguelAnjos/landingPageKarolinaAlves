import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex flex-col leading-none">
          <span
            className={`font-serif text-xl font-light tracking-widest transition-colors duration-300 ${
              scrolled ? 'text-[#2c2825]' : 'text-white'
            }`}
          >
            Dra. Karolina
          </span>
          <span
            className={`text-[10px] tracking-[0.3em] uppercase font-light transition-colors duration-300 ${
              scrolled ? 'text-[#b8966e]' : 'text-[#d4b896]'
            }`}
          >
            Harmonização Facial
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm tracking-wide font-light transition-colors duration-300 hover:text-[#b8966e] ${
                scrolled ? 'text-[#2c2825]' : 'text-white/90'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            className="ml-2 px-5 py-2.5 text-sm font-medium tracking-wide rounded-full border border-[#b8966e] text-[#b8966e] hover:bg-[#b8966e] hover:text-white transition-all duration-300"
          >
            Agendar
          </a>
        </nav>

        {/* Mobile burger */}
        <button
          className={`md:hidden transition-colors duration-300 ${
            scrolled ? 'text-[#2c2825]' : 'text-white'
          }`}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/98 backdrop-blur-md border-t border-stone-100 overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-[#2c2825] tracking-wide py-2 border-b border-stone-100 hover:text-[#b8966e] transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contato"
                onClick={() => setOpen(false)}
                className="mt-2 text-center px-5 py-3 text-sm font-medium tracking-wide rounded-full bg-[#b8966e] text-white"
              >
                Agendar Avaliação
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
