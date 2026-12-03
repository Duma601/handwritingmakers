import type { Metadata } from "next";
import { StubPage } from "@/components/stub-page";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Privacy notes for Handwriting Makers. Cookies and ads will be covered before either is used.",
  alternates: { canonical: absoluteUrl(paths.privacy) },
};

export default function PrivacyPage() {
  return (
    <StubPage title="Privacy">
      <p>
        This page will explain how Handwriting Makers handles information.
        Cookies and ads will be covered here before either is used on the
        site. This version does not ask for an account or an email address.
      </p>
    </StubPage>
  );
}
