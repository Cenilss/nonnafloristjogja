import { getSiteData } from "@/lib/content";
import LandingPage from "@/components/LandingPage";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getSiteData();
  return <LandingPage data={data} />;
}
