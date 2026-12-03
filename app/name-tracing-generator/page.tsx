import type { Metadata } from "next";
import { StubPage } from "@/components/stub-page";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Name Tracing Generator",
  description:
    "The name tracing generator is coming soon. Printable tracing sheets for a first name, a last name, or both.",
  alternates: { canonical: absoluteUrl(paths.nameTracing) },
};

export default function NameTracingGeneratorPage() {
  return (
    <StubPage title="Name Tracing Generator">
      <p>
        The name tracing generator is coming soon. It will build a printable
        tracing sheet for a first name, a last name, or both.
      </p>
    </StubPage>
  );
}
