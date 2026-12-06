import type { Metadata } from "next";
import LegalPage from "../components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Eliminare l'account | SS Europa",
  description: "Come eliminare il tuo account studente SS Europa dall'app, dal portale o via email, e quali dati vengono cancellati.",
  alternates: { canonical: "/delete-account" },
};

export default function Page() {
  return <LegalPage doc="delete" />;
}
