import { EventProvider } from "@/components/EventProvider";
import TopBar from "@/components/TopBar";
import Hero from "@/components/Hero";
import SetupSection from "@/components/SetupSection";
import BriefSection from "@/components/BriefSection";
import KitSection from "@/components/KitSection";
import AssetsSection from "@/components/AssetsSection";
import DaySection from "@/components/DaySection";
import TimingSection from "@/components/TimingSection";
import Closing from "@/components/Closing";

export default function Page() {
  return (
    <EventProvider>
      <TopBar />
      <Hero />
      <main className="wrap">
        <SetupSection />
        <BriefSection />
        <KitSection />
        <AssetsSection />
        <DaySection />
        <TimingSection />
      </main>
      <Closing />
    </EventProvider>
  );
}
