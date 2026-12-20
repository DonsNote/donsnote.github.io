import LegalDocument, { legalMetadata } from "@/components/ui/LegalDocument";

export const metadata = legalMetadata("privacy");

export default function PrivacyPage() {
  return <LegalDocument name="privacy" />;
}
