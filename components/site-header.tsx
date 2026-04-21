"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { siteSettings } from "@/lib/data"

const navLinks = [
  { href: "#about", label: "عن المقهى" },
  { href: "#menu", label: "القائمة" },
  { href: "#gallery", label: "المعرض" },
  { href: "#location", label: "الموقع" },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  // Close on Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled || open
            ? "bg-background/90 backdrop-blur-md border-b border-border/60 shadow-sm"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a
            href="#top"
            className="flex items-baseline gap-2 text-foreground"
            aria-label="خُمرة — الصفحة الرئيسية"
          >
            <span className="font-display text-2xl md:text-3xl font-bold tracking-tight">
              {siteSettings.brandAr}
            </span>
            <span className="hidden sm:inline text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {siteSettings.brandEn}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="التنقل الرئيسي">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#location"
              className="inline-flex items-center rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 hover:shadow-md"
            >
              زرنا
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="md:hidden inline-flex items-center justify-center rounded-full border border-border bg-card/90 p-2 text-foreground"
            aria-label="فتح القائمة"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile drawer — rendered outside header so its z-index stacks above the fixed header cleanly */}
      <div
        className={cn(
          "fixed inset-0 z-[100] md:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div
          className={cn(
            "absolute inset-0 bg-foreground/70 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />

        {/* Sheet */}
        <aside
          id="mobile-nav-drawer"
          className={cn(
            "absolute inset-y-0 right-0 flex h-full w-[88%] max-w-sm flex-col bg-background shadow-2xl transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "translate-x-full",
          )}
          role="dialog"
          aria-modal="true"
          aria-label="قائمة التنقل"
        >
          <div className="flex items-center justify-between border-b border-border/60 bg-background px-5 py-4">
            <span className="font-display text-2xl font-bold">
              {siteSettings.brandAr}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-full border border-border p-2 text-foreground transition-colors hover:bg-muted"
              aria-label="إغلاق القائمة"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            className="flex flex-1 flex-col gap-1 overflow-y-auto bg-background p-4"
            aria-label="تنقل الجوال"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-base font-medium text-foreground/90 transition-colors hover:bg-muted"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#location"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
            >
              زرنا
            </a>
          </nav>
        </aside>
      </div>
    </>
  )
}
