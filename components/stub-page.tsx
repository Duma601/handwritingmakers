export function StubPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight text-neutral-950">
        {title}
      </h1>
      <div className="mt-4 max-w-2xl text-base leading-7 text-neutral-800">
        {children}
      </div>
    </article>
  );
}
