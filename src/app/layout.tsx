import type { Metadata } from "next"
import { JetBrains_Mono, Space_Grotesk } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"
import { Footer } from "@/components/footer"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  icons: "/favicon.svg",
  title: "WEIRDSOFT — Web That Works. Weird That Wins.",
  description:
    "We build high-performance digital architectures for brands that aren't afraid of being different. Precision code meets brutalist aesthetics.",
  keywords: [
    "web development",
    "digital agency",
    "performance web",
    "e-commerce",
    "web app development",
    "brutalist design",
  ],
  authors: [{ name: "WEIRDSOFT" }],
  openGraph: {
    title: "WEIRDSOFT — Web That Works. Weird That Wins.",
    description:
      "High-performance digital architectures for brands that aren't afraid of being different.",
    type: "website",
    locale: "en_GB",
    siteName: "WEIRDSOFT",
  },
  twitter: {
    card: "summary_large_image",
    title: "WEIRDSOFT — Web That Works. Weird That Wins.",
    description:
      "High-performance digital architectures for brands that aren't afraid of being different.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth dark`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
