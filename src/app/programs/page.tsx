import type { Metadata } from "next";
import ProgramsView from "./ProgramsView";

export const metadata: Metadata = {
  title: "Programs — special education, therapy & vocational training",
  description:
    "Special education, life skills, physiotherapy, speech therapy, vocational training (tailoring, crafts), arts, yoga, transport and meals — free for every family at Shanti Special School, Vettom.",
  alternates: { canonical: "/programs/" },
};

export default function Page() {
  return <ProgramsView />;
}
