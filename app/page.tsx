import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Team from "./components/Team";
import Listings from "./components/Listings";
import Vacation from "./components/Vacation";
import WhyUs from "./components/WhyUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Team />
        <Listings />
        <Vacation />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
