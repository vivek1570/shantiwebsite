import type { Metadata } from "next";
import StoryView from "./StoryView";

export const metadata: Metadata = {
  title: "Our Story — from Santhi Special School to P. Balakrishnan Master Memorial",
  description:
    "How a community initiative in Vettom began in 2002 with seven children in one room and grew into P. Balakrishnan Master Memorial (Shanti) Special School, run by Vettam Kalasamskarika Vedi.",
  alternates: { canonical: "/our-story/" },
};

export default function Page() {
  return <StoryView />;
}
