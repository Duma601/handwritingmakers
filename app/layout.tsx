import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { andika, eduSa } from "@/lib/fonts";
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
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${andika.variable} ${eduSa.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-white text-neutral-950">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
