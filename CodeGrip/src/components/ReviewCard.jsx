import React from "react";
import { FaStar } from "react-icons/fa";

export const ReviewCard = ({ name, location, review }) => {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
            
            {/* Header: Name and Stars */}
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-gray-900">{name}</h3>
                <div className="flex gap-1 text-orange-500 text-sm">
                    <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                </div>
            </div>

            {/* Location */}
            <p className="text-sm text-gray-500 mb-6">{location}</p>

            {/* Review Text */}
            <p className="text-gray-600 text-[14px] leading-relaxed grow">
                {review}
            </p>
        </div>
    );
};