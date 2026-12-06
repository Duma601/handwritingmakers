import { articleSections, type ArticlePart } from "@/lib/home-copy";
import Link from "next/link";

function Part({ part }: { part: ArticlePart }) {
  if ("href" in part) {
    return (
      <Link href={part.href} className="underline">
        {part.text}
      </Link>
    );
  }
  return part.text;
}

export function HomeGuide() {
  return (
    <div className="space-y-12">
      {articleSections.map((section) => (
        <section key={section.heading}>
          <h2 className="font-display text-4xl text-ink sm:text-5xl">{section.heading}</h2>
          <div className="mt-4 space-y-4 text-lg leading-8">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.map((part) => part.text).join("")}>
                {paragraph.map((part) => (
                  <Part key={part.text} part={part} />
                ))}
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
