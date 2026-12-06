import Link from "next/link";
import { paths } from "@/lib/routes";

export function SiteFooter() {
  return (
    <footer className="site-footer border-t-[2.5px] border-ink bg-cream">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-4 py-5 lg:px-10">
        <div>
          <Link href={paths.home} className="inline-flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-[2.5px] border-ink bg-coral font-display text-sm text-white">
              Aa
            </span>
            <span className="font-display text-lg text-ink">Handwriting Makers</span>
          </Link>
          <p className="font-caption text-xl text-coral">Made with crayons</p>
        </div>
        <nav className="flex flex-wrap gap-4 text-sm font-extrabold">
          <Link href={paths.about} className="underline">
            About
          </Link>
          <Link href={paths.contact} className="underline">
            Contact
          </Link>
          <Link href={paths.privacy} className="underline">
            Privacy
          </Link>
          <Link href={paths.terms} className="underline">
            Terms
          </Link>
          <Link href={paths.disclaimer} className="underline">
            Disclaimer
          </Link>
        </nav>
      </div>
    </footer>
  );
}
