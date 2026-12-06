"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { paths } from "@/lib/routes";

const links = [
  { href: paths.generator, label: "Handwriting worksheet generator" },
  { href: paths.nameTracing, label: "Name tracing generator" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header w-full border-b-[2.5px] border-ink bg-paper">
      <div className="mx-auto flex w-full min-w-0 max-w-[1360px] flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <Link href={paths.home} className="inline-flex min-h-11 items-center gap-2">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-[2.5px] border-ink bg-coral font-display text-lg font-semibold text-white shadow-[3px_3px_0_#1F2C38]">
            Aa
          </span>
          <span className="font-display text-xl text-ink sm:text-2xl">
            Handwriting Makers
          </span>
        </Link>
        <nav className="flex w-full min-w-0 flex-col items-start gap-1 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-end sm:gap-2">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex min-h-11 shrink-0 items-center rounded-full border-[2.5px] px-2 text-[13px] leading-tight font-extrabold sm:px-4 sm:text-sm ${
                  active
                    ? "border-ink bg-cream text-ink shadow-[3px_3px_0_#1F2C38]"
                    : "border-transparent text-ink"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
