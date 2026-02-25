import BusinessAutomation from "../components/BusinessAutomation";
import Cards from "../components/Cards";
import CoreOfferings from "../components/CoreOfferings";
import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";
import StatsSection from "../components/StatsSection";
import Testimonials from "../components/Testimonials";
import TrustedSection from "../components/TrustedSection";

function Home() {
  return (
    <div>
      <Hero />
      <Cards/>
      <BusinessAutomation/>
      <CoreOfferings/>
      <StatsSection/>
      <ServicesSection/>
      <Testimonials/>
      <TrustedSection/>
    </div>
  );
}

export default Home;