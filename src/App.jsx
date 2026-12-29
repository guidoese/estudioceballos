import Header from "./Components/Landing/Header";
import Hero from "./Components/Landing/Hero";
import PracticeAreas from "./Components/Landing/PracticeAreas";
import About from "./Components/Landing/About";
import Differentials from "./Components/Landing/Differentials";
import FAQ from "./Components/Landing/FAQ";
import Contact from "./Components/Landing/Contact";
import Footer from "./Components/Landing/Footer";
import WhatsAppButton from "./Components/Landing/WhatsAppButton";
import "./styles/landing.css";

export default function App() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <PracticeAreas />
        <About />
        <Differentials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
