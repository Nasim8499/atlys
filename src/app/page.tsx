import { Hero, Nav } from "@/components/hero";
import { HelpToast, ExpertButton } from "@/components/help-widgets";
import { PopularRoutes } from "@/components/popular-routes";
import {
  Faq,
  Footer,
  HowItWorks,
  Perks,
  TrustStrip,
  WallOfLove,
} from "@/components/sections";
import { VisaProvider } from "@/components/visa-provider";
import { getDestinations } from "@/lib/queries";

export default async function HomePage() {
  const destinations = await getDestinations();

  return (
    <VisaProvider destinations={destinations}>
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <PopularRoutes total={destinations.length} />
        <HowItWorks />
        <Perks />
        <WallOfLove />
        <Faq expertCta={<ExpertButton className="flex" />} />
      </main>
      <Footer />
      <HelpToast />
    </VisaProvider>
  );
}
