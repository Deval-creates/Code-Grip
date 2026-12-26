import React from "react";
import {Link} from "react-router-dom"
import {useState} from "react";
import QuickEnquiry from "../Pages/QuickEnquiry";
import { 
    FaChalkboardTeacher, 
    FaLaptopCode, 
    FaRegClock, 
    FaBookOpen, 
    FaDesktop, 
    FaUsers 
} from "react-icons/fa";

export const Features = () => {
    const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
    const featuresData = [
        {
            id: 1,
            icon: <FaChalkboardTeacher />,
            title: "IT Experts as Trainers",
            description: "Our faculty members are highly experienced professionals from top-tier companies like Microsoft, IBM, Oracle, Wipro, Tech Mahindra, and many more.",
            iconBg: "bg-blue-100 text-blue-600",
            hoverBg: "group-hover:bg-blue-600 group-hover:text-white",
        },
        {
            id: 2,
            icon: <FaLaptopCode />,
            title: "Fully Hands-on Training",
            description: "We support any training with more practical classes. So, we always prefer to give hands-on training.",
            iconBg: "bg-emerald-100 text-emerald-600",
            hoverBg: "group-hover:bg-emerald-600 group-hover:text-white",
        },
        {
            id: 3,
            icon: <FaRegClock />,
            title: "Flexible Timings",
            description: "We have a pool of experienced trainers, so we can give students flexible timings and weekend classes.",
            iconBg: "bg-purple-100 text-purple-600",
            hoverBg: "group-hover:bg-purple-600 group-hover:text-white",
        },
        {
            id: 4,
            icon: <FaBookOpen />,
            title: "Curriculum",
            description: "Designed by Industry Experts. Most Advanced Course Contents.",
            iconBg: "bg-orange-100 text-orange-600",
            hoverBg: "group-hover:bg-orange-600 group-hover:text-white",
        },
        {
            id: 5,
            icon: <FaDesktop />,
            title: "Lab Support",
            description: "If you need software assistance, we are here to back you up. Bring your laptop and load the required software and learn.",
            iconBg: "bg-pink-100 text-pink-600",
            hoverBg: "group-hover:bg-pink-600 group-hover:text-white",
        },
        {
            id: 6,
            icon: <FaUsers />,
            title: "Limited Batch Size",
            description: "We have fixed a cap of 30 students per batch for individual attention to every student.",
            iconBg: "bg-indigo-100 text-indigo-600",
            hoverBg: "group-hover:bg-indigo-600 group-hover:text-white",
        }
    ];

    return (
        <>
        <section className="py-20 px-4 md:px-8 bg-[#f8fafc]">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuresData.map((feature) => (
                        <div 
                            key={feature.id} 
                            className="group relative overflow-hidden bg-[#f1f2f4] rounded-sm shadow-md hover:shadow-xl transition-all duration-300 ease-out hover:-translate-y-1 border border-gray-200 flex flex-col justify-between cursor-default"
                        >
                            {/* Background Geometric Chevron (Screenshot 2 style) */}
                            <div className="absolute top-0 right-0 w-48 h-48 pointer-events-none z-0">
                                <svg viewBox="0 0 200 200" className="w-full h-full">
                                    <polygon points="200,0 200,180 90,90" fill="#e2e5e9" />
                                    <polygon points="100,0 200,0 90,90 0,0" fill="#e9ecef" />
                                </svg>
                            </div>

                            {/* Card Content */}
                            <div className="p-9 relative z-10">
                                {/* Top Row: Title Left + Icon Right */}
                                <div className="w-full flex items-start justify-between gap-4 mb-6">
                                    <h3 className="text-xl md:text-2xl font-bold text-[#ea580c] group-hover:text-black transition-colors duration-300 text-left">
                                        {feature.title}
                                    </h3>

                                    <div className={`w-16 h-16 shrink-0 rounded-full flex items-center justify-center text-3xl transition-all duration-300 shadow-sm ${feature.iconBg} ${feature.hoverBg}`}>
                                        {feature.icon}
                                    </div>
                                </div>
                                
                                {/* Description */}
                                <p className="text-gray-700 text-base leading-relaxed text-left">
                                    {feature.description}
                                </p>
                            </div>

                            {/* Bottom Bar: Apply Now | Know More */}
                            <div className="grid grid-cols-2 bg-[#262626] text-white text-sm font-medium relative z-10 mt-auto">
                                <button onClick={() => setIsEnquiryOpen(true)} className="py-2 px-4 text-center border-r border-[#ea580c]/60 hover:bg-[#ea580c] transition-colors duration-200">
                                    Apply Now
                                </button>
                                <Link to="/course/java" className="py-2 px-4 text-center hover:bg-[#ea580c] transition-colors duration-200">
                                    Know More
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
        <QuickEnquiry
                isOpen={isEnquiryOpen}
                onClose={() => setIsEnquiryOpen(false)}
        />
        </>
    );
};