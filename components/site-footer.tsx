import { Instagram, MessageCircle } from "lucide-react"
import { siteSettings } from "@/lib/data"

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border/60 bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 md:flex-row md:px-8">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-bold text-foreground">
            {siteSettings.brandAr}
          </span>
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            · {siteSettings.brandEn}
          </span>
        </div>

        <nav aria-label="روابط التواصل الاجتماعي" className="flex items-center gap-3">
          <a
            href={siteSettings.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="انستغرام"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={siteSettings.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="واتساب"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} خُمرة كافية — جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  )
}
