// src/components/Home.jsx
import React from "react";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Portfolio from "./Portfolio";
import Resume from "./Resume";   // include if you want resume on landing
import Contact from "./Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Portfolio />
      <Resume />     {/* include here if you want resume content on home */}
      <Contact />
    </>
  );
}
