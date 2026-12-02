import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Header, Footer } from "@/components/chrome";
import "./globals.css";
export const metadata: Metadata = {
  title: {
    default: "vn/ui — Vietnamese UI components",
    template: "%s · vn/ui",
  },
  description:
    "Editable React and TypeScript UI components for Vietnamese applications. Install the source you need and make it your own.",
  keywords: [
    "vietnamese ui components",
    "vietnam ui library",
    "react vietnam",
    "shadcn vietnam",
    "vietnamese address picker",
    "vietqr react",
    "vietnamese phone input",
    "vietnamese currency input",
    "open-source react components",
  ],
  openGraph: {
    siteName: "vn/ui",
    type: "website",
    title: "vn/ui — Built for Vietnam. Made for developers.",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={GeistSans.variable + " " + GeistMono.variable}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch{}document.documentElement.lang=location.pathname.startsWith('/vi/docs')?'vi':'en'",
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
