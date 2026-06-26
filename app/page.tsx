import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Pain from "@/components/Pain";
import Qualifier from "@/components/Qualifier";
import Services from "@/components/Services";
import WhyTolius from "@/components/WhyTolius";
import About from "@/components/About";
import AuditSection from "@/components/AuditSection";
import Guarantee from "@/components/Guarantee";
import AuditValue from "@/components/AuditValue";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Ticker />
      <Pain />
      <Qualifier />
      <Services />
      <WhyTolius />
      <About />
      <AuditSection />
      <Guarantee />
      <AuditValue />
      <FinalCta />
      <Footer />
    </main>
  );
}
