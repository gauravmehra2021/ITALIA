import type { Metadata } from "next";
import LegalPage from "../components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Termini e condizioni | SS Europa",
  description: "Termini e condizioni d'uso del sito SS Europa, del portale studenti e dell'app SS Europa: iscrizione ai corsi, account, pagamenti, recesso e uso dei materiali.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage doc="terms" />;
}
