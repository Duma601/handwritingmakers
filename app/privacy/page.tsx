import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { absoluteUrl, paths } from "@/lib/routes";

const title = "Privacy Policy — Handwriting Makers";
const description =
  "Privacy policy for Handwriting Makers, including cookies and advertising.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl(paths.privacy) },
};

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy">
      <p>
        This page explains what we collect when you use handwritingmakers.com,
        including cookies and advertising. We do not require an account to
        print worksheets.
      </p>
      <h2 className="font-display text-2xl">Information we collect</h2>
      <p>
        We may collect basic usage data such as pages visited and device type.
        Generator text you type stays in the browser for the live preview.
      </p>
      <h2 className="font-display text-2xl">Cookies</h2>
      <p>
        We use cookies and similar technologies to remember preferences,
        understand traffic, and keep the site reliable. Essential cookies make
        the site work. Analytics cookies help us see which pages are useful.
      </p>
      <h2 className="font-display text-2xl">Advertising</h2>
      <p>
        We may show third-party ads in the future. Ad partners can use cookies
        or similar IDs to deliver and measure ads. Ads will not block printing
        worksheets.
      </p>
      <h2 className="font-display text-2xl">How we use information</h2>
      <p>
        To operate the site, improve worksheets and generators, measure
        performance, and — if ads are enabled — to show and measure advertising.
      </p>
      <h2 className="font-display text-2xl">Contact</h2>
      <p>Questions about privacy use the contact details listed on the About page.</p>
    </LegalShell>
  );
}
