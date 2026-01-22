import React from "react";
import Navbar from "./components/Navbar";
import SectionOne from "./components/SectionOne";
import SectionTwo from "./components/SectionTwo";
import SectionThree from "./components/SectionThree";
import CardsSection from "./components/CardsSection";
import QuoteSection from "./components/QuoteSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <SectionOne />
      <SectionTwo />
      <SectionThree />
      <CardsSection />
      <QuoteSection />
      
      <Footer />
    </>
  );
}
