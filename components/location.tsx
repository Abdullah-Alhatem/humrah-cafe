import { Clock, MapPin, MessageCircle, ExternalLink, Phone } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { siteSettings } from "@/lib/data"

export function Location() {
  return (
    <section id="location" className="relative bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-primary">
            Visit Us
          </p>
          <h2 className="underline-draw font-display text-4xl md:text-5xl font-bold text-foreground inline-block">
            زورونا
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground text-pretty">
            نسعد باستقبالكم في أي وقت — تفضلوا بزيارتنا أو تواصلوا معنا لحجز طاولة.
          </p>
        </Reveal>

        <Reveal className="mt-14 overflow-hidden rounded-2xl border border-border/70 bg-card shadow-lg">
          <div className="grid gap-0 md:grid-cols-5">
            {/* Info column */}
            <div className="flex flex-col gap-6 p-7 md:col-span-2 md:p-10">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">العنوان</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {siteSettings.addressAr}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-1 text-xs leading-relaxed text-muted-foreground/80"
                  >
                    {siteSettings.addressEn}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">ساعات العمل</h3>
                  <ul className="mt-2 flex flex-col gap-1 text-sm text-muted-foreground">
                    {siteSettings.hours.map((h) => (
                      <li key={h.day} className="flex items-center justify-between gap-4">
                        <span>{h.day}</span>
                        <span className="tabular-nums">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground/80">
                    {siteSettings.hoursNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">تواصل</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground" dir="ltr">
                    {siteSettings.phone}
                  </p>
                </div>
              </div>

              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <a
                  href={siteSettings.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  افتح في الخرائط
                </a>
                <a
                  href={siteSettings.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-all hover:bg-muted"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  واتساب
                </a>
              </div>
            </div>

            {/* Map column */}
            <div className="relative min-h-[320px] md:col-span-3 md:min-h-full">
              <iframe
                src={siteSettings.mapEmbed}
                title="خريطة موقع مقهى خُمرة"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
