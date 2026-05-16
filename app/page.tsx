import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Programs from "./components/Programs";
import PersonalTraining from "./components/PersonalTraining";
import Equipment from "./components/Equipment";
import Membership from "./components/Membership";
import Testimonials from "./components/Testimonials";
import ContactFooter from "./components/ContactFooter";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Programs />
      <PersonalTraining />
      <Equipment />
      <Membership />
      <Testimonials />
      <ContactFooter />
    </main>
  );
}
