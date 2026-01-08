import Image from "next/image";
import HeroSection from "../components/HeroSection";
import FeatureCourse from "@/components/FeatureCourse";
import { StickyScrollRevealDemo } from "@/components/StickyScroll";
import MovingCard from "@/components/MovingCard";
import UpcomingWebinars from "@/components/Webinar";
import Instructor from "@/components/Instructor";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      <h1 className="text-2xl text-center ">Music course</h1>
      <HeroSection/>
      <FeatureCourse/>
      <StickyScrollRevealDemo/>
      <MovingCard/>
      <UpcomingWebinars/>
      <Instructor/>
      <Footer/>
    </main>
  );
}
