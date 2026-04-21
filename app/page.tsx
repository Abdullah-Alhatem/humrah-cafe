import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { MenuSection } from "@/components/menu-section"
import { Gallery } from "@/components/gallery"
import { Location } from "@/components/location"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="relative bg-background">
      <SiteHeader />
      <Hero />
      <About />
      <MenuSection />
      <Gallery />
      <Location />
      <SiteFooter />
    </main>
  )
}
