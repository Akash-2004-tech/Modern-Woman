import React from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Spotlight from "./components/Spotlight.jsx";
import Deals from "./components/Deals.jsx";
import UGCProduct from "./UGCProducts.jsx";
import PGCProduct from "./PGCProducts.jsx";
import OurStory from "./OurStory.jsx";
import NewsBlog from "./components/NewsBlog.jsx";
import Footer from "./components/Footer.jsx"

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Spotlight />
      <Deals />
      <UGCProduct />
      <PGCProduct />
      <OurStory />
      <NewsBlog />
      <Footer/>
      
    </>
  );
}

export default App;


