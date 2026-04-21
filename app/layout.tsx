import type { Metadata, Viewport } from "next"
import { Tajawal, Amiri } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-tajawal",
  display: "swap",
})

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
})

export const metadata: Metadata = {
  title: "خُمرة كافية — قهوة مختصة وأجواء دافئة",
  description:
    "خُمرة كافية — مقهى مختص يقدم ألذ أنواع القهوة الساخنة والباردة والحلويات في أجواء دافئة تحت ضوء الفوانيس.",
  openGraph: {
    title: "خُمرة كافية",
    description: "حيث تلتقي القهوة بالأناقة — قهوة مختصة، حلويات، وأجواء خارجية دافئة.",
    type: "website",
    locale: "ar_SY",
  },
}

export const viewport: Viewport = {
  themeColor: "#3E1F0D",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} ${amiri.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
