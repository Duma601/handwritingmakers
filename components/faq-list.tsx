import { homeFaqs } from "@/lib/home-copy";
import { faqJsonLd } from "@/lib/json-ld";

export { faqJsonLd };

export function FaqList({
  items = homeFaqs,
}: {
  items?: readonly { question: string; answer: string }[];
}) {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <details
          key={item.question}
          open={index === 0}
          className="sticker bg-white px-4 py-3"
        >
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-extrabold text-ink">
            <span>{item.question}</span>
            <span className="faq-chevron shrink-0" aria-hidden="true" />
          </summary>
          <p className="pt-3 leading-7 text-ink">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
