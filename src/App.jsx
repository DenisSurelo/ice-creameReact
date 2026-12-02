import Header from "./components/Header.jsx";
import Products from "./components/Products.jsx";
import HowItsMade from "./components/HowItsMade.jsx";
import Banner from "./components/Banner.jsx";
import Testimonial from "./components/Testimonial.jsx";
import Locations from "./components/Locations.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Products />
        <HowItsMade />
        <Banner />
        <Testimonial />
        <Locations />
      </main>
      <Footer />
    </>
  );
}
