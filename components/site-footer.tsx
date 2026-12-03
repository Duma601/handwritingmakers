import Link from "next/link";
import { paths } from "@/lib/routes";

export function SiteFooter() {
  return (
    <footer className="site-footer border-t border-neutral-300">
      <div className="mx-auto flex max-w-3xl flex-wrap gap-4 px-4 py-6 text-sm text-neutral-700">
        <Link href={paths.about} className="underline">
          About
        </Link>
        <Link href={paths.privacy} className="underline">
          Privacy
        </Link>
        <Link href={paths.terms} className="underline">
          Terms
        </Link>
      </div>
    </footer>
  );
}
