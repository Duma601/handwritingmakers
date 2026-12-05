import Link from "next/link";
import { paths } from "@/lib/routes";

export function ComingSoon({
  kicker,
  title,
  body,
}: {
  kicker: string;
  title: string;
  body: string;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <p className="font-caption text-3xl text-coral">{kicker}</p>
      <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">{title}</h1>
      <p className="mt-4 text-lg leading-8">{body}</p>
      <p className="mt-6">
        <Link href={paths.generator} className="btn btn-coral">
          Handwriting worksheet generator
        </Link>
      </p>
    </article>
  );
}
