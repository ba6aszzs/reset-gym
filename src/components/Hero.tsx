import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden bg-[#0d0e0d]">
      {/* Spotlight vermelho */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(220,38,38,0.15) 0%, transparent 60%)" }}
      />

      {/* Barras horizontais decorativas */}
      <div className="absolute right-0 top-0 bottom-0 flex flex-col justify-center gap-3 pr-4 sm:pr-8">
        {[40, 60, 30, 70, 45, 55].map((w, i) => (
          <motion.div
            key={i}
            animate={{ width: `${w}px`, opacity: [0.08, 0.2, 0.08] }}
            transition={{ duration: 2 + i * 0.3, repeat: Infinity }}
            className="h-px"
            style={{ backgroundColor: "#DC2626", width: `${w}px` }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="flex gap-1">
                <motion.span animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="size-1.5 rounded-full bg-[#DC2626]" />
                <motion.span animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }} className="size-1.5 rounded-full bg-[#DC2626]" />
                <motion.span animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }} className="size-1.5 rounded-full bg-[#DC2626]" />
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#DC2626]">AO VIVO · Academia</span>
            </div>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="font-display text-[clamp(3.5rem,14vw,7rem)] font-black leading-[0.85] tracking-[-0.04em] uppercase"
          >
            <span className="text-white">RESET</span>
            <br />
            <span className="text-[#DC2626]" style={{ textShadow: "0 0 40px rgba(220,38,38,0.3)" }}>GYM</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-5 max-w-md text-sm leading-relaxed sm:text-base" style={{ color: "rgba(255,255,255,0.3)" }}>
            Reinvente seu corpo. Transforme sua mente. Supere seus limites todos os dias.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="https://wa.me/5547XXXXXXXX" className="flex min-h-12 items-center justify-center bg-[#DC2626] px-8 text-xs font-bold tracking-[0.15em] uppercase text-white transition-all hover:bg-[#b91c1c] sm:min-h-0 sm:py-3.5">
              COMECE AGORA
            </a>
            <a href="#pilares" className="flex min-h-12 items-center justify-center border px-8 text-xs font-bold tracking-[0.15em] uppercase transition-all sm:min-h-0 sm:py-3.5" style={{ borderColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)" }}>
              CONHECER
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
