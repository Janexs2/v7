"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import Image from "next/image"
import { MapPin } from "lucide-react"

export function Hero() {
  return (
    <section className="relative bg-[#0D3A7A] overflow-hidden">

      {/* Grain texture */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
        }}
      />

      {/* Top bar */}
      <motion.div
        className="relative z-30 py-5 px-6 md:px-16 flex items-center justify-between"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full border border-[#C9A33B]/60 flex items-center justify-center">
            <span className="text-xs font-bold text-[#C9A33B] font-serif tracking-wide">JM</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-white/90 font-semibold text-sm tracking-wide">Joice Mazzini</p>
            <p className="text-white/30 text-[10px] tracking-[0.25em] uppercase">Nutrição Funcional</p>
          </div>
        </div>
        <div className="flex items-center gap-2 border border-[#C9A33B]/50 px-4 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A33B] animate-pulse" />
          <span className="text-[#C9A33B] text-[11px] font-bold tracking-[0.25em] uppercase">Vagas Abertas</span>
        </div>
      </motion.div>

      {/* ═══════════════════════════════════════════
          MOBILE (< 1024px) — imagem card com texto sobreposto
      ═══════════════════════════════════════════ */}
      <div className="lg:hidden px-4 pb-10 pt-2 relative z-10">
        {/* Wrapper relativo: imagem + texto sobrepostos */}
        <motion.div
          className="relative mx-auto overflow-hidden"
          style={{
            width: "88%",
            maxWidth: 380,
            borderRadius: 24,
            border: "4px solid white",
            boxShadow: "0 24px 60px rgba(0,0,0,0.45), 0 8px 20px rgba(13,58,122,0.55)",
            minHeight: 480,
          }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {/* Imagem — cobre todo o container */}
          <Image
            src={CONFIG.fotoHero}
            alt={CONFIG.nome}
            fill
            className="object-cover object-top"
            priority
          />

          {/* Overlay escuro sobre a imagem para legibilidade */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(175deg, rgba(13,58,122,0.52) 0%, rgba(5,20,45,0.72) 100%)",
            }}
          />

          {/* Texto sobreposto — posição absoluta sobre a imagem */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 py-8"
            style={{ zIndex: 10 }}
          >
            {/* Eyebrow */}
            <div className="flex flex-col items-center gap-1 mb-5">
              <span className="text-[#C9A33B] text-[10px] font-bold tracking-[0.28em] uppercase">
                Especialista em TEA &amp; TDAH
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="block w-5 h-px bg-[#C9A33B]/50" />
                <span className="text-white/40 text-[9px] tracking-widest uppercase">{CONFIG.crn}</span>
                <span className="block w-5 h-px bg-[#C9A33B]/50" />
              </div>
            </div>

            {/* Headline */}
            <h1 className="font-serif uppercase leading-[0.88] mb-5 text-white">
              <span className="block text-4xl sm:text-5xl">Autismo</span>
              <span className="block text-4xl sm:text-5xl text-[#C9A33B]">&amp; Nutrição</span>
              <span className="block text-lg sm:text-xl font-sans font-light text-white/55 mt-2.5 tracking-wide normal-case">
                Da Teoria à Prática
              </span>
            </h1>

            <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 max-w-xs">
              Atendimento especializado em Autismo, TDAH, seletividade alimentar e suplementação individualizada.
            </p>

            <div className="flex items-center justify-center gap-1.5 mb-6 text-white/40">
              <MapPin className="w-3 h-3 shrink-0" />
              <span className="text-[11px] tracking-wide">Online · Todo o Brasil e mundo</span>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
              <a
                href={CONFIG.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-[#C9A33B] text-white font-bold text-xs tracking-widest uppercase rounded-md hover:bg-[#b8922e] transition-colors duration-300"
              >
                Agendar Consulta
              </a>
              <a
                href="#sobre"
                className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-white/30 text-white/75 hover:border-[#C9A33B]/70 hover:text-[#C9A33B] transition-all duration-300 text-xs tracking-widest uppercase rounded-md"
              >
                Saiba mais
              </a>
            </div>
          </div>
        </motion.div>

        {/* Scroll cue mobile */}
        <motion.div
          className="flex justify-center mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1"
          >
            <span className="text-white/20 text-[9px] tracking-[0.3em] uppercase">Role para baixo</span>
            <div className="w-px h-6 bg-gradient-to-b from-white/20 to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      {/* ═══════════════════════════════════════════
          DESKTOP (≥ 1024px) — split 50/50 editorial
      ═══════════════════════════════════════════ */}
      <div className="hidden lg:flex min-h-screen">

        {/* Left col — text content */}
        <motion.div
          className="flex-1 flex flex-col justify-center px-16 xl:px-24 py-20 relative z-10"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {/* Radial glow left side */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse 70% 60% at 30% 50%, rgba(27,95,191,0.10) 0%, transparent 70%)",
            }}
          />

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-8 relative z-10">
            <span className="block w-8 h-px bg-[#C9A33B]" />
            <span className="text-[#C9A33B] text-[11px] font-bold tracking-[0.35em] uppercase">
              Especialista em TEA &amp; TDAH
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif uppercase leading-[0.88] mb-8 text-white relative z-10">
            <span className="block text-6xl xl:text-7xl 2xl:text-8xl">Autismo</span>
            <span className="block text-6xl xl:text-7xl 2xl:text-8xl text-[#C9A33B]">&amp; Nutrição</span>
            <span className="block text-2xl xl:text-3xl font-sans font-light text-white/45 mt-4 tracking-wide normal-case">
              Da Teoria à Prática
            </span>
          </h1>

          <p className="text-white/70 text-lg xl:text-xl leading-relaxed mb-8 max-w-md relative z-10">
            Atendimento especializado em Autismo, TDAH, seletividade alimentar e suplementação individualizada para famílias atípicas.
          </p>

          <div className="flex items-center gap-2 mb-10 text-white/35 relative z-10">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="text-xs tracking-wide">Online · Todo o Brasil e mundo</span>
          </div>

          {/* CTAs */}
          <div className="flex gap-3 relative z-10">
            <a
              href={CONFIG.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#C9A33B] text-white font-bold text-sm tracking-widest uppercase rounded-md hover:bg-[#b8922e] hover:shadow-[0_0_30px_rgba(201,163,59,0.4)] transition-all duration-300"
            >
              Agendar Consulta
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-white/65 hover:border-[#C9A33B]/60 hover:text-[#C9A33B] transition-all duration-300 text-sm tracking-widest uppercase rounded-md"
            >
              Conheça meu trabalho
            </a>
          </div>

          {/* CRN */}
          <p className="text-white/20 text-[10px] tracking-[0.2em] uppercase mt-10 relative z-10">
            {CONFIG.crn}
          </p>
        </motion.div>

        {/* Right col — image, full height, no overlay needed */}
        <motion.div
          className="w-[52%] xl:w-[55%] relative flex-shrink-0"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          {/* Image fills right column entirely */}
          <Image
            src={CONFIG.fotoHero}
            alt={CONFIG.nome}
            fill
            className="object-cover object-top"
            priority
          />

          {/* Left-side fade so image blends into text column */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(to right, #0D3A7A 0%, transparent 18%)",
            }}
          />

          {/* Subtle bottom fade */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(to top, rgba(13,58,122,0.30) 0%, transparent 25%)",
            }}
          />

          {/* Name badge overlay */}
          <div className="absolute bottom-8 left-8 z-20 bg-[#0D3A7A]/85 border border-[#C9A33B]/30 px-5 py-4 backdrop-blur-sm">
            <p className="text-white font-bold text-sm">{CONFIG.nome}</p>
            <p className="text-[#C9A33B] text-xs tracking-widest uppercase mt-0.5">{CONFIG.crn}</p>
          </div>
        </motion.div>
      </div>

      {/* Desktop scroll cue */}
      <motion.div
        className="hidden lg:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-20 justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-white/20 text-[10px] tracking-[0.3em] uppercase">Role para baixo</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
        </motion.div>
      </motion.div>

    </section>
  )
}
