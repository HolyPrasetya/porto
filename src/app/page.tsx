import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import WorkExperience from "@/components/WorkExperience";
import Organization from "@/components/Organization";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
// import SpiderCompanion from "@/components/SpiderCompanion";
import Hero from "@/components/Hero";
import { RouteLine } from "@/components/parallax";

export default function HomePage() {
  return (
    <>
      <Navbar />
      {/* <SpiderCompanion /> */}
      <main>
        <Hero />
        <RouteLine>
        <About />
        <WorkExperience />
        <Projects />
        <Achievements />
        <Organization />
        <Testimonials />
        <Contact />
        </RouteLine>
      </main>
    </>
  );
}
