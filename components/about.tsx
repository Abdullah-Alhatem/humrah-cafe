import Image from "next/image"
import { Coffee, Flame, Trees } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { siteSettings, trustPoints } from "@/lib/data"

const iconMap = {
  coffee: Coffee,
  flame: Flame,
  trees: Trees,
} as const

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
          {/* Image column (left in RTL = visually right side for LTR readers, correct for RTL) */}
          <Reveal className="order-2 md:order-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border/60 shadow-xl">
              <Image
                src="/images/lanterns.jpg"
                alt="فوانيس معلّقة على شجرة السرو داخل مقهى خُمرة"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
            </div>
          </Reveal>

          {/* Text column */}
          <div className="order-1 md:order-2">
            <Reveal>
              <p className="mb-4 text-xs uppercase tracking-[0.4em] text-primary">
                عن المقهى
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground text-balance leading-tight">
                ركن هادئ، قهوة صادقة.
              </h2>
              <p className="mt-6 text-base md:text-lg leading-loose text-muted-foreground text-pretty">
                {siteSettings.shortAbout}
              </p>
            </Reveal>

            <Reveal stagger className="mt-10 grid gap-4 sm:grid-cols-1">
              {trustPoints.map((point) => {
                const Icon = iconMap[point.icon as keyof typeof iconMap]
                return (
                  <div
                    key={point.title}
                    className="flex items-start gap-4 rounded-xl border border-border/60 bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {point.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
