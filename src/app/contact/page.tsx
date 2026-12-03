import type { Metadata } from "next";
import ContactView from "./ContactView";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description:
    "Address, phone, WhatsApp and directions to P. Balakrishnan Master Memorial (Shanti) Special School, Vettam PO, Tirur, Malappuram, Kerala 676102.",
  alternates: { canonical: "/contact/" },
};

export default function Page() {
  return <ContactView />;
}
