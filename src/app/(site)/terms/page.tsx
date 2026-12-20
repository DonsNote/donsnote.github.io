import LegalDocument, { legalMetadata } from "@/components/ui/LegalDocument";

export const metadata = legalMetadata("terms");

export default function TermsPage() {
  return <LegalDocument name="terms" />;
}
