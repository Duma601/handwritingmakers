import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";

const title = "Contact — Handwriting Makers";
const description =
  "Contact Handwriting Makers at support@handwritingmakers.com. We reply within 1–2 business days.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: paths.contact,
});

export default function ContactPage() {
  return (
    <LegalShell title="Contact">
      <p>
        Email{" "}
        <a className="underline" href="mailto:support@handwritingmakers.com">
          support@handwritingmakers.com
        </a>
        .
      </p>
      <p>
        That is the public address for questions about the site, printing, and
        the worksheets. We read every message and reply within 1–2 business
        days.
      </p>
      <p>There is no contact form, and you do not need an account to write.</p>
    </LegalShell>
  );
}
