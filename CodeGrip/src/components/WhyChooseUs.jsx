import React from "react";
import { 
    FaBook, 
    FaBuilding, 
    FaDesktop, 
    FaClock, 
    FaLaptopCode, 
    FaUserGraduate 
} from "react-icons/fa";

export const WhyChooseUs = () => {
    
    const services = [
        {
            id: 1,
            icon: <FaBook />,
            title: "Best Learning Environment",
            desc: "At our Centre we ensure for best learning environment."
        },
        {
            id: 2,
            icon: <FaBuilding />,
            title: "Industry Specific projects",
            desc: "Choose group project from Banking, Retail, Healthcare, Entertainment, Ecommerce, & Sports."
        },
        {
            id: 3,
            icon: <FaDesktop />,
            title: "All Day open Lab",
            desc: "You can sit for any long hour in full day open lab."
        },
        {
            id: 4,
            icon: <FaClock />,
            title: "Flexible batch timmings",
            desc: "lots of parallel batches running to suite your timming."
        },
        {
            id: 5,
            icon: <FaLaptopCode />,
            title: "More practical classes",
            desc: "Any training with more practical classes. So, we always prefers to give hands-on training."
        },
        {
            id: 6,
            icon: <FaBook />,
            title: "Curriculum",
            desc: "Quality training with less price is only at CodeGrip."
        },
        {
            id: 7,
            icon: <FaBuilding />,
            title: "Company Interview Preparation",
            desc: "Courses in covered with interview point questions and real-time scenarios of what the company may look after from you."
        },
        {
            id: 8,
            icon: <FaUserGraduate />,
            title: "Demo Classes",
            desc: "You can attend our free demo classes before starting new batch"
        }
    ];

    return (
       
        <section className="relative bg-[#f8fafc] pt-32 pb-20 px-4 md:px-8">
            
            
            <div className="absolute top-0 left-0 w-full h-87.5 bg-[#1e1e1e] z-0"></div>

            <div className="relative max-w-7xl mx-auto z-10">
                
                
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Why You Need Our Service
                    </h2>
                    <p className="text-gray-400 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
                        A Choice that makes a big difference in your career. CodeGrip is committed to helping its
                        students to reach their goals and their training experiences, by providing the innovative
                        surroundings and faculties.
                    </p>
                </div>

                {/* Overlapping White Card */}
                <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-10">
                    
                    {/* Grid Layout (4 columns on desktop) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                        
                        {services.map((service) => (
                            
                            <div key={service.id} className="group flex flex-col items-start transition-all duration-300">
                                
                                {/* Icon Container */}
                                <div className="mb-4 text-[#7c3aed] text-4xl transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1">
                                    {service.icon}
                                </div>
                                
                                {/* Title */}
                                <h3 className="text-[16px] font-bold text-gray-900 mb-2 transition-colors duration-300 group-hover:text-[#7c3aed]">
                                    {service.title}
                                </h3>
                                
                                {/* Description */}
                                <p className="text-[13px] text-gray-500 leading-relaxed">
                                    {service.desc}
                                </p>
                            </div>
                        ))}
                        
                    </div>

                    {/* Bottom Text inside the card */}
                    <div className="mt-16 text-center text-sm text-gray-600 font-medium">
                        If you have any questions in your mind, Just click{" "}
                        <a href="/contact" className="text-red-500 hover:text-red-600 underline transition-colors">
                            here
                        </a>{" "}
                        to write or you can Call to{" "}
                        <a href="tel:+918299155781" className="text-[#f97316] hover:text-orange-600 transition-colors">
                            (+91)8299155781
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
};