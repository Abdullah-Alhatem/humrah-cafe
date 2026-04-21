import { Reveal } from "@/components/reveal"
import { menu } from "@/lib/data"

export function MenuSection() {
  return (
    <section id="menu" className="relative bg-secondary/40 py-24 md:py-32">
      {/* Decorative top border */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-primary">
            Our Menu
          </p>
          <h2 className="underline-draw font-display text-4xl md:text-5xl font-bold text-foreground inline-block">
            القائمة
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground text-pretty">
            قهوة مختصة، مشروبات باردة منعشة، وحلويات محضّرة بعناية — الأسعار بالليرة السورية.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {menu.map((category) => (
            <Reveal
              key={category.id}
              stagger
              className="group flex flex-col rounded-2xl border border-border/70 bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl md:p-9"
            >
              <div>
                <div className="mb-6 flex items-baseline justify-between border-b border-border/70 pb-4">
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                    {category.title}
                  </h3>
                  {category.subtitle ? (
                    <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                      {category.subtitle}
                    </span>
                  ) : null}
                </div>

                <ul className="flex flex-col gap-3">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-4 text-base"
                    >
                      <span className="font-medium text-foreground/90">
                        {item.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mx-2 h-px flex-1 translate-y-1 border-b border-dashed border-border"
                      />
                      {item.price ? (
                        <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary tabular-nums">
                          {item.price}{" "}
                          <span className="text-[10px] font-normal text-primary/70">
                            ل.س
                          </span>
                        </span>
                      ) : (
                        <span className="shrink-0 text-xs font-medium text-muted-foreground">
                          حسب التوفّر
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center text-sm text-muted-foreground">
          <p>* قد تختلف الأسعار بحسب التوفّر. للاستفسار، يرجى التواصل معنا.</p>
        </Reveal>
      </div>
    </section>
  )
}
