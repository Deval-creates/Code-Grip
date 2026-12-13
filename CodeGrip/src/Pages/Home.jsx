
import { Features } from "../components/Features";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { StudyPackages } from "../components/StudyPackages";
import { Testimonials } from "../components/Testimonials";
import { AboutUs } from "../components/AboutUs";
import {HeroSlider} from "../components/Hero"; 

export default function Home() {
  return (
    <>
      <HeroSlider />
      <Features />
      <WhyChooseUs />
      <StudyPackages />
      <Testimonials />
      <AboutUs />
    </>
  );
}