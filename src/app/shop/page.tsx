import type { Metadata } from "next";
import ShopView from "./ShopView";

export const metadata: Metadata = {
  title: "Shop — products made by our students",
  description:
    "Buy cloth bags, doormats, cleaning products and crafts made in the vocational unit of Shanti Special School, Vettom. Order on WhatsApp; every purchase supports the students.",
  alternates: { canonical: "/shop/" },
};

export default function Page() {
  return <ShopView />;
}
