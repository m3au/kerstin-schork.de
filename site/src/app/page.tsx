import { HomeContent } from "@/components/HomeContent";
import { homePageMetadata } from "@/lib/seo";

export const metadata = homePageMetadata();

export default function HomePage() {
  return <HomeContent />;
}