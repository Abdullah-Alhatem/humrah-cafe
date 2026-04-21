import Image from "next/image"
import { ArrowLeft, MapPin } from "lucide-react"
import { siteSettings } from "@/lib/data"

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      <Image
        src="/images/terrace.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Warm overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(40,20,10,0.55)_0%,rgba(40,20,10,0.35)_45%,rgba(40,20,10,0.75)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs tracking-[0.25em] text-white/90 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D2A679]" aria-hidden="true" />
          SPECIALTY COFFEE · SYRIA
        </p>

        <h1 className="font-display text-[clamp(4rem,14vw,9rem)] leading-none font-bold text-white text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]">
          {siteSettings.brandAr}
        </h1>

        <p className="mt-2 text-sm uppercase tracking-[0.5em] text-[#E8D4B8]">
          {siteSettings.brandEn} · Café
        </p>

        <p className="mx-auto mt-8 max-w-xl text-balance text-lg leading-relaxed text-white/90 md:text-xl">
          {siteSettings.tagline}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#menu"
            className="group inline-flex items-center gap-2 rounded-full bg-[#D2A679] px-7 py-3.5 text-sm font-medium text-[#3E1F0D] transition-all hover:-translate-y-0.5 hover:bg-[#E0B890] hover:shadow-lg"
          >
            استعرض القائمة
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          </a>
          <a
            href="#location"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-all hover:bg-white/15"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            زرنا
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center text-white/70">
        <div className="mx-auto h-10 w-px bg-white/50 animate-pulse" aria-hidden="true" />
        <span className="mt-2 block text-[10px] tracking-[0.4em]">SCROLL</span>
      </div>
    </section>
  )
}
