import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Logotypes from "../components/Logotypes";
import Services from "../components/Services";
import ServicesCards from "../components/ServicesCards";
import CTASection from "../components/CTASection";
import Casestudies from "../components/Casestudies";
import Case from "../components/Case";
import Working from "../components/Working";
import WorkingProcess from "../components/WorkingProcess";
import Team from "../components/Team";
import Members from "../components/Members";
import Testimonials from "../components/Testimonials";
import Testsection from "../components/Testsection";
import Contact from "../components/Contact";
import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer";

export default function Homepage() {
  return (
    <div className="w-full overflow-hidden bg-white">
      <Navbar />
      <Hero />
      <Logotypes />
      <Services />
      <ServicesCards />
      <CTASection />
      <Casestudies />
      <Case />
      <Working />
      <WorkingProcess />
      <Team />
      <Members />
      <Testimonials />
      <Testsection />
      <Contact />
      <ContactUs />
      <Footer />
    </div>
  );
}