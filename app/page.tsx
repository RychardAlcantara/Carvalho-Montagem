import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Coverage from "@/components/Coverage";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";
import Reveal from "@/components/Reveal";
import { Analytics } from '@vercel/analytics/next';

export default function Home() {
  return (
    <>
      <Header />

      <main className="bg-[#000000] text-white overflow-hidden">
         <Reveal>
           <Hero />
         </Reveal>

        <Reveal>
          <Stats />
        </Reveal>

        <Reveal delay={0.1}>
          <Services />
        </Reveal>

        <Reveal delay={0.2}>
          <Gallery />
        </Reveal>

        <Reveal delay={0.3}>
          <Coverage />
        </Reveal>

        <Reveal delay={0.4}>
          <Testimonials />
        </Reveal>

        <Reveal delay={0.5}>
          <Contact />
        </Reveal>
      </main>

      <Footer />
      <FloatingWhatsapp />
      <Analytics />
    </>
  );
}