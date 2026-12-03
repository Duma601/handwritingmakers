import Link from "next/link";
import { paths } from "@/lib/routes";

export function SiteHeader() {
  return (
    <header className="site-header border-b border-neutral-300">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link href={paths.home} className="font-semibold text-neutral-950">
          Handwriting Makers
        </Link>
        <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <Link href={paths.generator} className="underline">
            Handwriting worksheet generator
          </Link>
          <Link href={paths.nameTracing} className="underline">
            Name tracing generator
          </Link>
        </nav>
      </div>
    </header>
  );
}
