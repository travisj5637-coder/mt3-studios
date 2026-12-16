import { LanguageProvider } from "@/i18n/LanguageContext";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Artists from "@/components/Artists";
import NewRelease from "@/components/NewRelease";
import Showcase from "@/components/Showcase";
import MusicSection from "@/components/MusicSection";
import TheBeginning from "@/components/TheBeginning";
import Services from "@/components/Services";
import About from "@/components/About";
import Merch from "@/components/Merch";
import Connect from "@/components/Connect";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Atmosphere from "@/components/Atmosphere";

export default function Index() {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-background text-foreground">
        <Atmosphere />
        <Header />
        <main>
          <Hero />
          <NewRelease />
          <Showcase />
          <Artists />
          <MusicSection />
          <TheBeginning />
          <Services />
          <About />
          <Merch />
          <Connect />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}