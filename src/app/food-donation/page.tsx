import type { Metadata } from "next";
import FoodView from "./FoodView";

export const metadata: Metadata = {
  title: "Sponsor a Meal — book breakfast or lunch",
  description:
    "Sponsor breakfast or lunch for the students of Shanti Special School, Vettom on your birthday, anniversary or in memory of a loved one. See free dates and book online.",
  alternates: { canonical: "/food-donation/" },
};

export default function Page() {
  return <FoodView />;
}
