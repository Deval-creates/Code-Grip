import React from "react";
import { FaJava, FaShieldAlt, FaCode,  } from "react-icons/fa";

export const PackageCard = ({ 
    title, 
    icon, 
    duration, 
    includes, 
    isActive, 
    buttonColor 
}) => {
    return (
        <div 
            className={`bg-white rounded-2xl p-2 flex flex-col items-center text-center transition-all duration-300 border border-gray-100 ${
                isActive 
                ? "shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] scale-105 z-10" // Active card is slightly bigger and has a strong shadow
                : "shadow-sm hover:shadow-md opacity-80 mt-4 mb-4" // Inactive cards are normal
            }`}
        >
            {/* Icon */}
            <div className="text-green-500 text-5xl mb-6">
                {icon}
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold text-gray-800 tracking-[0.2em] uppercase mb-4">
                {title}
            </h3>

            {/* Divider */}
            <div className="w-full h-px bg-gray-200 mb-6"></div>

            {/* Duration */}
            <p className="text-orange-500 font-medium mb-2">{duration}</p>
            
            {/* Big Text */}
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
                30-45 days
            </h2>

            {/* Includes */}
            <div className="text-gray-500 text-sm mb-8">
                <p className="mb-1">Package Includes</p>
                <p className="font-medium text-gray-600">{includes}</p>
            </div>

            {/* Button */}
            <button 
                className={`mt-auto px-6 py-3 rounded-full text-white font-bold text-sm tracking-wide transition-all duration-300 w-full max-w-50 shadow-md hover:shadow-lg ${
                    buttonColor === "green" 
                    ? "bg-[#5cb85c] hover:bg-[#4cae4c]" // Green button
                    : "bg-[#f97316] hover:bg-[#ea580c]" // Orange button
                }`}
            >
                MORE DETAILS
            </button>
        </div>
    );
};