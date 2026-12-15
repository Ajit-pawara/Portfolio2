import Preloader from "@/components/Preloader";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CapabilityMatrix from "@/components/CapabilityMatrix";
import Work from "@/components/Work";
import ArsenalTimeline from "@/components/ArsenalTimeline";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <Header />
      <main id="main">
        <Hero />
        <CapabilityMatrix />
        <Work />
        <ArsenalTimeline />
      </main>
      <Footer />
    </>
  );
}
