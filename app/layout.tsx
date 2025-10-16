import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ChatWidget } from "@/components/chat-widget"
import { ServiceWorkerRegistration } from "@/components/service-worker-registration"
import { ConfigProvider } from "@/lib/config/context"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Tagra – Everything You Need. All in One Place.",
  description: "High-quality lawn mowers and garden equipment, designed for reliability, efficiency, and ease of use.",
  generator: "v0.app",
  manifest: "/manifest.json",
  themeColor: "#10b981",
  viewport: "width=device-width, initial-scale=1",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Tagra",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: "Tagra",
    title: "Tagra – Premium Garden Equipment",
    description: "High-quality lawn mowers and garden equipment, designed for reliability, efficiency, and ease of use.",
  },
  twitter: {
    card: "summary",
    title: "Tagra – Premium Garden Equipment",
    description: "High-quality lawn mowers and garden equipment, designed for reliability, efficiency, and ease of use.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#10b981" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Tagra" />
        <meta name="msapplication-TileColor" content="#10b981" />
        <meta name="msapplication-tap-highlight" content="no" />
      </head>
      <body className={`font-sans antialiased`}>
        <ServiceWorkerRegistration />
        <ConfigProvider>
          <SiteHeader />
          <main className="min-h-screen">{children}</main>
          <SiteFooter />
          <ChatWidget />
          <Analytics />
        </ConfigProvider>
      </body>
    </html>
  )
}
