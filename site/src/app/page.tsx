import type { Metadata } from "next";
import { HomeContent } from "@/components/HomeContent";

export const metadata: Metadata = {
  title: "Kerstin Schork · Mobile Wundversorgung in Miltenberg & Amorbach",
};

export default function HomePage() {
  return <HomeContent />;
}