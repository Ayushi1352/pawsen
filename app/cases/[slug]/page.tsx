import { permanentRedirect } from "next/navigation";

export function generateStaticParams() {
  return [{ slug: "case-details" }];
}

export default function CaseDetailsRedirectPage() {
  permanentRedirect("/adoption/adoption-details");
}
