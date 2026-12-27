import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { PersonalHeader } from "components/personal-header"
import { PersonalFooter } from "components/personal-footer"
import { siteConfig } from "lib/site"

const SITE_NAME = "aanthonymax"
const SITE_DESCRIPTION = "Anthony Max. SE • TW • Fetch API enjoyer"

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["Anthony Max", "web developer", "open source", "developer tools"],
  authors: [{ name: "Anthony Max", url: "https://x.com/aanthonymax" }],
  creator: "Anthony Max",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: "/",
    images: [
      {
        url: "/preview.png",
        width: 1438,
        height: 697,
        alt: "Anthony Max's personal website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    creator: "@aanthonymax",
    images: ["/preview.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontMono.variable} font-sans antialiased`}
    >
      <body>
        <div className="flex min-h-svh flex-col">
          <PersonalHeader />
          <div className="flex-1">{children}</div>
          <PersonalFooter />
        </div>
      </body>
    </html>
  )
}
