import type { Metadata } from "next";
import TeamView from "./TeamView";

export const metadata: Metadata = {
  title: "Our Team — management committee & staff",
  description:
    "The management committee of Vettam Kalasamskarika Vedi and the teachers, therapists and staff of Shanti Special School, Vettom.",
  alternates: { canonical: "/our-team/" },
};

export default function Page() {
  return <TeamView />;
}
