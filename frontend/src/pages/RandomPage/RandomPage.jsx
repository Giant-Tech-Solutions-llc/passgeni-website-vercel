import React from "react";
import HeroSection from "./HeroSection";
import RandomGenerator from "./RandomGenerator";
import Control from "../../components/control/Control";
import Testimonial from "../../components/testimonial/Testimonial";
import Faq from "../../components/faq/Faq";

const RandomPage = () => {
  return (
    <div>
      <HeroSection />
      <RandomGenerator />
      <Control />
      <Testimonial />
      <Faq />
    </div>
  );
};

export default RandomPage;
