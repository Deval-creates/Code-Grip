import React from "react";
import { FiMonitor, FiGlobe, FiSmartphone, FiSpeaker, FiPenTool, FiServer } from "react-icons/fi";
import {AboutUs} from "../components/AboutUs"; 
import {Link} from "react-router-dom";

export default function ItServices() {
  const services = [
    {
      icon: <FiMonitor />,
      title: "Software development",
      desc: "Software development is the process of conceiving, specifying, designing, programming, documenting, testing.",
    },
    {
      icon: <FiGlobe />,
      title: "Web development",
      desc: "Web development is the work involved in developing a web site for the Internet (World Wide Web) or an intranet.",
    },
    {
      icon: <FiSmartphone />,
      title: "Mobile app development",
      desc: "Mobile app development is the act or process by which a mobile app is developed.",
    },
    {
      icon: <FiSpeaker />,
      title: "Digital Marketing",
      desc: "Digital marketing encompasses all marketing efforts that use an electronic device or the internet.",
    },
    {
      icon: <FiPenTool />,
      title: "Graphic Designing",
      desc: "Graphic design is the process of visual communication and problem-solving through the use of typography.",
    },
    {
      icon: <FiServer />,
      title: "Domain and Hosting",
      desc: "Domain name is the first face of a business when we talk digitally. Web hosting is a service that allows organizations.",
    },
  ];

  return (
    <div className="w-full">
      
      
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
            <span className="text-white">IT SERVICES</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            IT Services
          </h1>
        </div>
      </section>

      {/* MAIN SERVICES SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 text-center">
          
          {services.map((service, index) => (
            <div key={index} className="flex flex-col items-center group">
              {/* Icon Container */}
              <div className="text-[#1d4ed8] text-6xl md:text-7xl mb-6 relative">
                 <div className="absolute inset-0 text-[#d4af37] opacity-30 translate-x-1 translate-y-1 blur-[1px]">
                    {service.icon}
                 </div>
                 <div className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1">
                    {service.icon}
                 </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-wide">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                {service.desc}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* CTA BUTTON SECTION */}
      <section className="pb-20 flex justify-center">
        <button className="bg-[#f97316] hover:bg-[#ea580c] text-white font-medium text-sm md:text-base tracking-wider px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <Link to="/contact">
            CONTACT US NOW
          </Link>
        </button>
      </section>

      {/*ABOUT US COMPONENT*/}
      <AboutUs />
      
    </div>
  );
}