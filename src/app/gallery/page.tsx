import type { Metadata } from "next";
import GalleryView from "./GalleryView";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: "Photos of students, classrooms, vocational training, celebrations and the campus of Shanti Special School, Vettom.",
  alternates: { canonical: "/gallery/" },
};

export default function Page() {
  return <GalleryView />;
}
