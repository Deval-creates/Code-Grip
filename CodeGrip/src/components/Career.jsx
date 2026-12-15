import { AboutUs } from "./AboutUs";
import {Link} from "react-router-dom"
export default function Career() {
  const careerSteps = [
    {
      number: "01.",
      title: "How to choose your career path?",
      desc: "With Consulting with our Counselling expert you can choose a better path for your Career.",
    },
    {
      number: "02.",
      title: "How to move towards Professionalism?",
      desc: "By Choosing Our Professional Courses ,you can tend your career to Company like Environment",
    },
    {
      number: "03.",
      title: "How to change the trends?",
      desc: "Adapt new technologies ,Innovate continually,Accelerate time-to-market for new products and services.",
    },
  ];

  return (
    <>
      <section className="relative w-full h-62.5 md:h-75 flex items-center overflow-hidden">
        {/* Background Image with Opacity */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-300"
          style={{ backgroundImage: "url('/world.jpg')" }}
        ></div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs md:text-sm font-bold tracking-widest text-white mb-3 uppercase">
            <span>HOME</span>
            <span className="text-[#5cb85c] text-lg leading-none">»</span>
            <span className="text-white">CAREER</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Career
          </h1>
        </div>
      </section>

      {/* ================= GET CAREER HEIGHTS SECTION ================= */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          
          {/* Heading */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get Career Heights
            </h2>
            <p className="text-gray-500 text-sm md:text-base">
              Join Our Latest learning Programs to get the peek Height in your Career
            </p>
          </div>

          {/* 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 relative">
            {careerSteps.map((step, index) => (
              <div key={index} className="relative flex flex-col justify-between">
                <div>
                  {/* Number + Title */}
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3">
                    <span className="text-[#f97316] mr-1">{step.number}</span>
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {step.desc}
                  </p>
                </div>

                {/* Small arrow below text */}
                <div className="text-gray-500 text-sm font-bold mb-2">
                  &gt;
                </div>

                {/* Big Orange Arrow between columns (Only on desktop) */}
                {index < careerSteps.length - 1 && (
                  <div className="hidden md:flex absolute top-8 -right-4 lg:-right-5 text-[#f97316] text-3xl font-light select-none">
                    ❯
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="flex justify-center mt-12 md:mt-16">
            <button className="bg-[#f97316] hover:bg-[#ea580c] text-white font-medium text-sm md:text-base tracking-wider px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <Link to="/contact">
                CONTACT US NOW
              </Link>
            </button>
          </div>

        </div>
      </section>

      {/* AboutUs */}
      <AboutUs />
    </>
  );
}