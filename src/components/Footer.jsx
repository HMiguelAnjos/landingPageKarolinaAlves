import { MessageCircle } from 'lucide-react'
import { WHATSAPP_BARE, INSTAGRAM } from '../constants'

function InstagramIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-[#2c2825] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div>
            <div className="font-serif text-xl text-white font-light tracking-widest">
              Dra. Karolina Alves
            </div>
            <div className="text-[10px] text-[#b8966e] tracking-[0.3em] uppercase mt-0.5">
              Harmonização Facial
            </div>
          </div>

          {/* Links */}
          <nav className="flex gap-6 text-[#8b7d74] text-xs tracking-wide">
            {['#sobre','#servicos','#resultados','#depoimentos','#contato'].map((href) => (
              <a key={href} href={href} className="hover:text-[#b8966e] transition-colors">
                {href.replace('#','')}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex gap-3">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:border-[#b8966e] hover:text-[#b8966e] transition-all duration-300"
              aria-label="Instagram @drakarolinaalves"
            >
              <InstagramIcon size={15} />
            </a>
            <a
              href={WHATSAPP_BARE}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:border-[#b8966e] hover:text-[#b8966e] transition-all duration-300"
              aria-label="WhatsApp"
            >
              <MessageCircle size={15} />
            </a>
          </div>
        </div>

        <div className="h-px bg-white/8 my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-[#8b7d74] text-xs font-light">
          <p>© 2025 Dra. Karolina Alves. Todos os direitos reservados.</p>
          <p>CRO-SP 00000 · Clínica regulamentada pela ANVISA</p>
        </div>
      </div>
    </footer>
  )
}
