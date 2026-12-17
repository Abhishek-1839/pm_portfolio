import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { profile, site } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata({ title: site.title, description: site.description, path: "/" }),
  authors: [{ name: profile.name }],
};

export const viewport: Viewport = { themeColor: "#f7f9fc" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <p>
              © {new Date().getFullYear()} {profile.name}
            </p>
          </div>
        </footer>
        <Reveal />
      </body>
    </html>
  );
}
