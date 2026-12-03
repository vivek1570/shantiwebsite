import type { Metadata } from "next";
import SupportView from "./SupportView";

export const metadata: Metadata = {
  title: "Donate & Support — 80G tax exemption",
  description:
    "Support a free charitable special school in Vettom, Kerala. Donate by bank transfer or UPI (80G tax exemption), sponsor a meal, give equipment or volunteer.",
  alternates: { canonical: "/support/" },
};

export default function Page() {
  return <SupportView />;
}
