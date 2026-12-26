import { CompanySlider } from "../components/CompanySlider";
import { Features } from "../components/Features";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { StudyPackages } from "../components/StudyPackages";
import { Testimonials } from "../components/Testimonials";
import { AboutUs } from "../components/AboutUs";
import { HeroSlider } from "../components/Hero";
import { InstituteInfo } from "../components/InstituteInfo";
import { TrainingPrograms } from "../components/TrainingPrograms";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <Features />
      <CompanySlider />
      <TrainingPrograms />
      <InstituteInfo />
      <Testimonials />
      <AboutUs />
    </>
  );
}