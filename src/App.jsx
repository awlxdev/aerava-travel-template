
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import Discover from "./sections/Discover";
import TourPackages from "./sections/TourPackages";
import Homestay from "./sections/Homestay";
import Facilities from "./sections/Facilities";
import Itinerary from "./sections/Itinerary";
import About from "./sections/About";
import Gallery from "./sections/Gallery";
import Booking from "./sections/Booking";
import BackToTop from "./components/BackToTop";

import "./styles/global.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Discover />
        <TourPackages />
        <Homestay />
        <Facilities />
        <Itinerary />
        <About />
        <Gallery />
        <Booking />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
