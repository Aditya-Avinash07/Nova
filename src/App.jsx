import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Capabilities from "./components/Capabilities.jsx";
import Showcase from "./components/Showcase.jsx";
import Stats from "./components/Stats.jsx";
import Process from "./components/Process.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";
import { useReveal } from "./hooks/useReveal.js";

export default function App() {
  useReveal();

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Capabilities />
        <Showcase />
        <Stats />
        <Process />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
