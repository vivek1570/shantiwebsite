import type { Metadata } from "next";
import NewsView from "./NewsView";

export const metadata: Metadata = {
  title: "News & Events",
  description:
    "Latest news, upcoming events, celebrations, visits and achievements at P. Balakrishnan Master Memorial (Shanti) Special School, Vettom, Tirur.",
  alternates: { canonical: "/news-events/" },
};

export default function Page() {
  return <NewsView />;
}
