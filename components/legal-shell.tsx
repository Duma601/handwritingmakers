export function LegalShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 lg:px-6">
      <h1 className="font-display text-4xl text-ink sm:text-5xl">{title}</h1>
      <div className="mt-5 space-y-4 text-lg leading-8 text-ink">{children}</div>
    </article>
  );
}
