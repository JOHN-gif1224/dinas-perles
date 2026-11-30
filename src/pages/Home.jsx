import Hero from "../components/sections/Hero.jsx";
import About from "../components/sections/About.jsx";
import Gallery from "../components/sections/Gallery.jsx";
import Location from "../components/sections/Location.jsx";
import Contact from "../components/sections/Contact.jsx";
import BeadDivider from "../components/ui/BeadDivider.jsx";

// Le site vitrine est une "single page" (une seule route) : chaque section
// correspond à une ancre du menu. Si le site grandit (ex. page dédiée par
// création), on pourra introduire react-router-dom à ce moment-là — inutile
// tant qu'il n'y a qu'une page.
export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <BeadDivider />
      <Gallery />
      <Location />
      <Contact />
    </main>
  );
}
