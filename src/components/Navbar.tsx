import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0d0e0d]/95 border-b" style={{ borderColor: "rgba(220,38,38,0.06)" }}>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="font-display text-lg font-black tracking-[0.1em] uppercase text-[#DC2626]">RESET</a>
        <div className="hidden items-center gap-8 md:flex">
          {["pilares","sobre","diferenciais"].map(h => (
            <a key={h} href={`#${h}`} className="text-[11px] font-bold tracking-[0.12em] uppercase transition-colors hover:text-[#DC2626]" style={{ color: "rgba(255,255,255,0.3)" }}>{h}</a>
          ))}
          <a href="https://wa.me/5547XXXXXXXX" className="bg-[#DC2626] px-5 py-2.5 text-[11px] font-bold tracking-[0.12em] uppercase text-white transition-all hover:bg-[#b91c1c]">MATRICULE-SE</a>
        </div>
        <button className="relative z-50 flex size-11 items-center justify-center md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          <div className="flex flex-col gap-1"><motion.span animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }} className="block h-0.5 w-5 bg-[#DC2626]" /><motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} className="block h-0.5 w-5 bg-[#DC2626]" /><motion.span animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }} className="block h-0.5 w-5 bg-[#DC2626]" /></div>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t bg-[#0d0e0d]" style={{ borderColor: "rgba(220,38,38,0.06)" }}>
            <div className="flex flex-col gap-1 px-4 py-4 sm:px-6">
              {["pilares","sobre","diferenciais"].map(l => (
                <a key={l} href={`#${l}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded px-4 text-[11px] font-bold tracking-[0.12em] uppercase" style={{ color: "rgba(255,255,255,0.3)" }}>{l}</a>
              ))}
              <a href="https://wa.me/5547XXXXXXXX" className="mt-2 flex min-h-11 items-center justify-center bg-[#DC2626] px-4 text-[11px] font-bold tracking-[0.12em] uppercase text-white rounded-sm">MATRICULE-SE</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
