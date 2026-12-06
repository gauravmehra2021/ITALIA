import type { Metadata } from "next";
import LegalPage from "../components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Informativa sulla privacy | SS Europa",
  description: "Informativa sulla privacy di SS Europa: quali dati raccogliamo sul sito, nel portale studenti e nell'app SS Europa, perché, per quanto tempo e quali sono i tuoi diritti (GDPR).",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return <LegalPage doc="privacy" />;
}
