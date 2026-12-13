import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaCheckCircle, FaJava, FaShieldAlt, FaCode, FaPython } from "react-icons/fa";
import { PackageCard } from "./PackageCard";


import "swiper/css";
import "swiper/css/pagination";

export const StudyPackages = () => {
    
    const features = [
        "2+ hours Classes", "technical expert faculty",
        "less fee", "full industrial training",
        "full Lab support", "interview preparation",
        "flexible timings", "college projects availability",
        "full learning environment", "Attention on Each student"
    ];

    
    const packages = [
        {
            id: 1,
            title: "Java Package",
            icon: <FaJava />,
            duration: "30-45 Days",
            includes: "(Core Java + Oracle + Adv.Java)",
            buttonColor: "orange"
        },
        {
            id: 2,
            title: "Ethical Hacking",
            icon: <FaShieldAlt />,
            duration: "30-45 Days",
            includes: "(DDoS Attack, Crack Password)",
            buttonColor: "green"
        },
        {
            id: 3,
            title: "Asp.Net Package",
            icon: <FaCode />,
            duration: "30-45 Days",
            includes: "(C# + Asp.Net + Sql Server)",
            buttonColor: "orange"
        },
        {
            id: 4,
            title: "Python Package",
            icon: <FaPython />,
            duration: "30-45 Days",
            includes: "(Core Python + Django)",
            buttonColor: "green"
        }
    ];

    return (
        <section className="py-5 px-4 md:px-8 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                
                {/* LEFT SIDE: Text and Features */}
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        Choose Your Study Package
                    </h2>
                    <p className="text-gray-500 mb-8 leading-relaxed">
                        There are many Different Packages, So Have a look at all of the most popular
                        packages here. Courses are designed for continuing career development and
                        are offered by a number of leading technical domain experts around the world.
                    </p>

                    {/* 2-Column Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                        {features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <FaCheckCircle className="text-orange-500 text-lg shrink-0" />
                                <span className="text-gray-700 text-sm font-medium">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT SIDE: Slider */}
                <div className="relative w-full">
                    <Swiper
                        modules={[Autoplay, Pagination]}
                        spaceBetween={12}
                        slidesPerView={1}
                        centeredSlides={true}
                        loop={true}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 30,
                            },
                            
                            1024: {
                                slidesPerView: 2.5, 
                                spaceBetween: 40,
                            },
                        }}
                        className="pb-16" 
                    >
                    {[...packages, ...packages].map((pkg, index) => (
                        <SwiperSlide key={`${pkg.id}-${index}`} className="h-auto py-6">
                        {({ isActive }) => (
                            <PackageCard 
                                title={pkg.title}
                                icon={pkg.icon}
                                duration={pkg.duration}
                                includes={pkg.includes}
                                buttonColor={pkg.buttonColor}
                                isActive={isActive}
                            />
                    )}
                    </SwiperSlide>
                    ))}
                    </Swiper>
                </div>
                
            </div>
        </section>
    );
};