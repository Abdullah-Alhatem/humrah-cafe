import Image from "next/image"
import { Reveal } from "@/components/reveal"
import { gallery } from "@/lib/data"
import { cn } from "@/lib/utils"

// Explicit class map so Tailwind can see them at build time
const spanClass: Record<string, string> = {
  "col-span-2 row-span-2": "md:col-span-2 md:row-span-2",
  "col-span-2": "md:col-span-2",
}

export function Gallery() {
  return (
    <section id="gallery" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-primary">
            The Space
          </p>
          <h2 className="underline-draw font-display text-4xl md:text-5xl font-bold text-foreground inline-block">
            المعرض
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground text-pretty">
            لمحات من تراسنا الخارجي، تفاصيل فناجيننا، وأجواء ما بين الرشفة والأخرى.
          </p>
        </Reveal>

        <Reveal
          stagger
          className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[220px] md:gap-4"
        >
          {gallery.map((img, idx) => (
            <figure
              key={img.src}
              className={cn(
                "group relative overflow-hidden rounded-xl border border-border/60 bg-muted",
                idx === 0
                  ? "col-span-2 aspect-[4/5] md:aspect-auto"
                  : "aspect-square md:aspect-auto",
                spanClass[img.span] ?? "",
              )}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
