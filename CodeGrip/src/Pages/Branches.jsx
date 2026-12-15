
import React from "react";
import { Link, useParams } from "react-router-dom";
import { branchesData } from "../data/branchesData";
import {AboutUs} from "../components/AboutUs";

export default function Branches() {
  
  const { branchId } = useParams();

  const displayBranches = branchId ? branchesData.filter(b => b.id === branchId.toLowerCase()) : branchesData;



  return (
    <div className="w-full bg-white min-h-screen">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full h-50 md:h-62.5 flex items-center bg-gray-50 overflow-hidden border-b border-gray-100">
        {/* Background Image with Low Opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-300"
          style={{ backgroundImage: "url('/world.jpg')" }}
        ></div>
        
       

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs md:text-sm font-bold tracking-widest text-white mb-2 uppercase">
            <Link to="/" className="hover:text-gray-900 transition">HOME</Link>
            <span className="text-[#5cb85c] text-lg leading-none">»</span>
            <span className="text-white">BRANCHES</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Branches
          </h1>
        </div>
      </section>

      {/* ================= REACH TO US SECTION ================= */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        
        {/* Heading & Subtitle */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">
            Reach to Us
          </h2>
          <p className="text-gray-500 text-sm md:text-base">
            Our Centers are situated in two Cities
          </p>
        </div>

        {/* Horizontal Divider Line */}
        <div className="w-full h-px bg-gray-200 mb-8"></div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8">
          {displayBranches.map((branch) => (
            <div key={branch.id} className="text-left">
              
              {/* City Number & Name */}
              <h3 className="text-lg md:text-xl font-bold mb-2">
                <span className="text-[#f97316] mr-1">{branch.number}</span>
                <span className="text-gray-800">{branch.name}</span>
              </h3>

              {/* Mobile Number */}
              <p className="text-gray-600 text-sm md:text-base mb-4">
                Mobile : <span className="text-gray-700">{branch.mobile}</span>
              </p>

              {/* Address */}
              <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-md">
                Address : {branch.address}
              </p>

            </div>
          ))}
        </div>

      </section>

      {/* ================= ABOUT US COMPONENT ================= */}
      <AboutUs />

    </div>
  );
}