import React from "react";

export const SyllabusCard = ({ title, topics }) => {
  return (
    <div className="bg-white border border-gray-200 shadow-sm rounded-md p-6 w-full max-w-xl mx-auto">
      <h3 className="text-xl font-bold text-gray-900 mb-6 tracking-wide">
        {title}
      </h3>

      <div className="flex flex-col gap-4">
        {topics.map((topic, index) => (
          <div key={index} className="flex items-end w-full">
            {/* Topic Name */}
            <span className="text-sm md:text-base text-gray-600 bg-white pr-2 shrink-0">
              {topic.name}
            </span>
            
            
            <div className="grow border-b-2 border-dotted border-gray-300 mx-1 mb-1.5"></div>
            
            {/* Page Number */}
            <span className="text-sm md:text-base text-gray-600 bg-white pl-2 shrink-0 font-medium">
              {topic.page}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};