import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { buildMetadata } from "@/lib/seo";
import { personJsonLd, site } from "@/content/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { RevealRoot } from "@/components/motion";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...buildMetadata(),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#100e0c" },
  ],
};

/**
 * Resolve the theme before first paint.
 *
 * Runs blocking in <head>, so there's no flash of the wrong ground colour.
 * Kept as a string rather than a module because it must execute before any
 * bundle loads — it's ~200 bytes and worth every one of them.
 */
const themeScript = `
(function(){
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored === 'light' || stored === 'dark'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          // Static, author-controlled content from src/content/site.ts.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
        />
      </head>
      <body className={`${fontVariables} grain antialiased`}>
        <SiteHeader />
        <RevealRoot>
          <main id="main">{children}</main>
        </RevealRoot>
        <SiteFooter />
      </body>
    </html>
  );
}
