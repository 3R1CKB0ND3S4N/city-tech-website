import CityUniverse from "@/components/experiences/CityUniverse";
import Ambient from "@/components/experiences/Ambient";
import MediaTakeover from "@/components/experiences/MediaTakeover";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import Showcase from "@/components/Showcase";
import Footer from "@/components/Footer";
import {
  Hero,
  Manifesto,
  Expertise,
  Convergence,
  About,
  Hub,
  Contact,
} from "@/components/Sections";
export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Pular para o conteúdo
      </a>
      <Header />
      <Ambient />
      <main id="main">
        <Hero />
        <Manifesto />
        <Expertise />
        <MediaTakeover />
        <Convergence />
        <Showcase />
        <About />
        <CityUniverse />
        <Hub />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
