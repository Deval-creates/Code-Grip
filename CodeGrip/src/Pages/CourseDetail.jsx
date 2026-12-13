import React from "react";
import { useParams, Link } from "react-router-dom";
import { SyllabusCard } from "../components/SyllabusCard";
import { coursesData } from "../data/coursesData";
import {AboutUs} from "../components/AboutUs"; 

export default function CourseDetail() {
  // URL se courseId nikal rahe hain (e.g., /course/java => courseId = 'java')
  const { courseId } = useParams();
  
  // Data array se us course ka data nikal rahe hain
  const course = coursesData[courseId];

  // Agar galat URL dalega toh error dikhega
  if (!course) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Course Not Found!</h1>
        <Link to="/it-services" className="text-orange-500 hover:underline">
          Go Back to IT Services
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#f8f9fa] min-h-screen">
      
      {/* ================= HERO SECTION (Same as IT Services) ================= */}
      <section className="relative w-full h-50 md:h-62.5 flex items-center bg-gray-50 overflow-hidden border-b border-gray-200">
        {/* Background Image with Opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: "url('/world.jpg')" }}
        ></div>
        
        <div className="absolute inset-0 bg-white/40"></div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs md:text-sm font-bold tracking-widest text-gray-500 mb-2 uppercase">
            <Link to="/" className="hover:text-gray-900 transition">HOME</Link>
            <span className="text-[#5cb85c] text-lg leading-none">»</span>
            {/* Dynamic Title in Breadcrumb */}
            <span className="text-gray-900">{course.title.replace(' Details', '')}</span>
          </div>
          {/* Dynamic Title */}
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            {course.title}
          </h1>
        </div>
      </section>

      {/* ================= SYLLABUS GRID SECTION ================= */}
      {/* max-w-5xl lagaya hai taaki screen par bahut jyada fail na jaye */}
      <section className="py-16 px-4 max-w-5xl mx-auto">
        {/* Mobile par 1 column, desktop par 2 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {course.sections.map((section, index) => (
            <SyllabusCard 
              key={index}
              title={section.title}
              topics={section.topics}
            />
          ))}
        </div>
      </section>

      {/* ================= ABOUT US COMPONENT ================= */}
      <AboutUs />
      
    </div>
  );
}