import Hero from "@/components/Hero";
import About from "@/components/About";
import WorkAreas from "@/components/WorkAreas";
import Gallery from "@/components/Gallery";
import Problems from "@/components/Problems";
import StayUpdated from "@/components/StayUpdated";
import Volunteering from "@/components/Volunteering";
import HumbleBeginnings from "@/components/HumbleBeginnings";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <WorkAreas />
      <Gallery />
      <Problems />
      <StayUpdated />
      <Volunteering />
      <HumbleBeginnings />
      <Contact />
    </>
  );
}
