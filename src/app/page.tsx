// import Image from "next/image";


import Heading from "../components/Heading";
import About from "../components/About";
import Result from "../components/Results";
import Work from "../components/Work";
import Features from "../components/Features";
import Benifits from "../components/Benifits";
import Portfolio from "../components/Portfolio";
import Services from "../components/Services";
import Launch from "../components/Launch";
import Pricing from "../components/Pricing";
import Testimonial from "../components/Testimonial";
import Faq from "../components/Faq";
import Join from "../components/Join";
import Footer from "../components/Footer";
import ScrollToTopButton from "../components/ScrollToTopButton";

export default function Home() {
  return (
    <>
      
      <ScrollToTopButton />
      <Heading />
      <About />
      <Result />
      <Work />
      <Features />
      <Benifits />
      <Portfolio />
      <Services />
      <Launch />
      <Pricing />
      <Testimonial />
      <Faq />
      <Join />
      <Footer />
    </>
  );
}
