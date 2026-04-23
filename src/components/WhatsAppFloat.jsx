import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'
import { WHATSAPP } from '../constants'

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false)
  const [bubbleOpen, setBubbleOpen] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!visible) return
    const t = setTimeout(() => setBubbleOpen(true), 500)
    return () => clearTimeout(t)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
          {/* Bubble */}
          <AnimatePresence>
            {bubbleOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                transition={{ duration: 0.3 }}
                className="relative bg-white rounded-2xl rounded-br-sm shadow-xl p-4 max-w-[220px] border border-[#e8e0d8]"
              >
                <button
                  onClick={() => setBubbleOpen(false)}
                  className="absolute top-2 right-2 text-[#8b7d74] hover:text-[#2c2825]"
                  aria-label="Fechar"
                >
                  <X size={12} />
                </button>
                <p className="text-[#2c2825] text-xs font-light leading-relaxed pr-4">
                  Olá! Agende sua{' '}
                  <strong className="font-medium">avaliação gratuita</strong>{' '}
                  agora mesmo. 💛
                </p>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block text-center text-xs font-medium text-white bg-[#25d366] rounded-full py-2 px-4 hover:bg-[#20bb5a] transition-colors"
                >
                  Iniciar conversa
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <motion.a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="relative w-14 h-14 rounded-full bg-[#25d366] flex items-center justify-center shadow-lg shadow-[#25d366]/40 hover:scale-110 transition-transform duration-200"
            aria-label="WhatsApp"
          >
            <MessageCircle size={24} className="text-white fill-white" />
            <span className="absolute w-14 h-14 rounded-full bg-[#25d366]/40 animate-ping" />
          </motion.a>
        </div>
      )}
    </AnimatePresence>
  )
}
