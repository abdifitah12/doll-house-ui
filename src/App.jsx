import Navbar from "./assets/components/Navbar.jsx";
import Hero from "./assets/components/Hero.jsx";
import Bestsellers from "./assets/components/Bestsellers.jsx";
import New from "./assets/components/New.jsx";
import FaceMakeup from "./assets/components/FaceMakeup.jsx";
import EyeMakeup from "./assets/components/EyeMakeup.jsx";
import LipsMakeup from "./assets/components/LipsMakeup.jsx";
import Footer from "./assets/components/Footer";
import Makeup from "./assets/components/Makeup.jsx";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-pink-50 via-pink-100 to-pink-50">
     <Navbar />

      <main className="flex-1">
        <Hero />
        <Bestsellers />
        <New />
        <FaceMakeup  />
        <EyeMakeup />
        <LipsMakeup />
        <Makeup /> 
      </main>

        <Footer />
    </div>
  );
}
