import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { andika, caveat, eduSa, fredoka, nunito } from "@/lib/fonts";
import { HOME_DESCRIPTION, HOME_TITLE } from "@/lib/home-copy";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://handwritingmakers.com"),
  title: {
    default: HOME_TITLE,
    template: "%s | Handwriting Makers",
  },
  description: HOME_DESCRIPTION,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Handwriting Makers",
    locale: "en_US",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "https://handwritingmakers.com/",
  },
  twitter: {
    card: "summary",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${nunito.variable} ${caveat.variable} ${andika.variable} ${eduSa.variable} h-full`}
    >
      <body className="flex min-h-full flex-col text-ink">
        <SiteHeader />
        <main className="w-full min-w-0 flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
