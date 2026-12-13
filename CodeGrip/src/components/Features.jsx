import React from "react";
import { 
    FaChalkboardTeacher, 
    FaLaptopCode, 
    FaRegClock, 
    FaBookOpen, 
    FaDesktop, 
    FaUsers 
} from "react-icons/fa";

export const Features = () => {
    
    const featuresData = [
        {
            id: 1,
            icon: <FaChalkboardTeacher />,
            title: "IT Experts as Trainers",
            description: "Our faculty members are highly experienced professionals from top-tier companies like Microsoft, IBM, Oracle, Wipro, Tech Mahindra, and many more.",
            
            iconBg: "bg-blue-50 text-blue-600",
            hoverBg: "group-hover:bg-blue-600 group-hover:text-white",
            titleHover: "group-hover:text-blue-600"
        },
        {
            id: 2,
            icon: <FaLaptopCode />,
            title: "Fully Hands-on Training",
            description: "We support any training with more practical classes. So, we always prefer to give hands-on training.",
            
            iconBg: "bg-emerald-50 text-emerald-600",
            hoverBg: "group-hover:bg-emerald-600 group-hover:text-white",
            titleHover: "group-hover:text-emerald-600"
        },
        {
            id: 3,
            icon: <FaRegClock />,
            title: "Flexible Timings",
            description: "We have a pool of experienced trainers, so we can give students flexible timings and weekend classes.",
            
            iconBg: "bg-purple-50 text-purple-600",
            hoverBg: "group-hover:bg-purple-600 group-hover:text-white",
            titleHover: "group-hover:text-purple-600"
        },
        {
            id: 4,
            icon: <FaBookOpen />,
            title: "Curriculum",
            description: "Designed by Industry Experts. Most Advanced Course Contents.",
           
            iconBg: "bg-orange-50 text-orange-600",
            hoverBg: "group-hover:bg-orange-600 group-hover:text-white",
            titleHover: "group-hover:text-orange-600"
        },
        {
            id: 5,
            icon: <FaDesktop />,
            title: "Lab Support",
            description: "If you need software assistance, we are here to back you up. Bring your laptop and load the required software and learn.",
            
            iconBg: "bg-pink-50 text-pink-600",
            hoverBg: "group-hover:bg-pink-600 group-hover:text-white",
            titleHover: "group-hover:text-pink-600"
        },
        {
            id: 6,
            icon: <FaUsers />,
            title: "Limited Batch Size",
            description: "We have fixed a cap of 30 students per batch for individual attention to every student.",
            
            iconBg: "bg-indigo-50 text-indigo-600",
            hoverBg: "group-hover:bg-indigo-600 group-hover:text-white",
            titleHover: "group-hover:text-indigo-600"
        }
    ];

    return (
        <section className="py-20 px-4 md:px-8 bg-[#f8fafc]"> {/* Light gray background */}
            <div className="max-w-7xl mx-auto">

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuresData.map((feature) => (
                        <div 
                            key={feature.id} 
                            // Card styling: White bg, rounded, subtle shadow, hover par upar uthega (translate-y) aur shadow badhegi
                            className="group bg-white p-8 rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 ease-out hover:-translate-y-2 border border-gray-100 flex flex-col items-center text-center cursor-default"
                        >
                            {/* Icon Container with dynamic colors */}
                            <div className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-6 transition-all duration-300 ${feature.iconBg} ${feature.hoverBg}`}>
                                {feature.icon}
                            </div>
                            
                            {/* Title */}
                            <h3 className={`text-xl font-bold text-gray-800 mb-3 transition-colors duration-300 ${feature.titleHover}`}>
                                {feature.title}
                            </h3>
                            
                            {/* Description */}
                            <p className="text-gray-500 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};