import React from "react";
import {
  Content,
  Control,
  Faq,
  Features,
  Home,
  Testimonial,
  Trusted,
  Generate
} from "../../components/index.js";

const HomePage = () => {
  return (
    <>
      <Home />
      <Generate/>
      <Content />
      <Control />
      <Trusted /> 
      <Testimonial />
      <Features />
      <Faq />
    </>
  );
};

export default HomePage;
