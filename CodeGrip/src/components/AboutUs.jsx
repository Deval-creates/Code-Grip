import React from "react";
import { FaPhoneAlt, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export const AboutUs = () => {
    return (
        <footer className="relative bg-[#1a1a1a] bg-[url('/world.jpg')] bg-cover bg-center bg-no-repeat text-gray-300 py-16 px-6 md:px-12 lg:px-24">
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Main Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
                
                {/* LEFT SIDE: About Us Section */}
                <div>
                    <h2 className="text-xl font-semibold text-white mb-6">About Us</h2>
                    
                    
                    <p className="text-sm leading-relaxed mb-8 text-gray-300">
                        Codegrip offers best training in trending technologies. We
                        believe in building the right knowledge of the subject which
                        helps them to build confidence in students. We have trainers
                        from top-tier companies like Microsoft, Infosys, IBM, Oracle,
                        Wipro, Tech Mahindra and many more on senior positions.
                        Their experience will help our students to get clear concepts
                        and become more creative. The way we designed our course,
                        will make the students learn and explore the subject in an
                        innovative way.
                    </p>

                    {/* Contact Info */}
                    <div className="space-y-4 mb-8 text-sm">
                        {/* Phone */}
                        <div className="flex items-start gap-3">
                            <FaPhoneAlt className="text-gray-400 mt-1 shrink-0" />
                            <p className="text-gray-300">
                                <span className="text-white font-medium">Lucknow:</span> +919415066016 &nbsp;&nbsp;
                                <span className="text-white font-medium">Banglore:</span> +919945317545
                            </p>
                        </div>

                        {/* Address */}
                        <div className="flex items-start gap-3">
                            <FaMapMarkerAlt className="text-gray-400 mt-1 shrink-0" />
                            <div className="text-gray-300">
                                <p className="text-white font-medium mb-1">Address:</p>
                                <p className="mb-2">Banglore : 2nd Floor, CITA Building 7th Block, Koramangala, Banglore</p>
                                <p>Lucknow: 2nd Floor, Tajpuriya Palace, Faizabad Road, Near Lekhraj Metro Station, Indira Nagar, Lucknow</p>
                            </div>
                        </div>
                    </div>

                    {/* Social Icons */}
                    <div className="flex items-center gap-5 text-gray-400">
                        <a href="https://www.facebook.com/people/Codegrip/100063570296628/#" target="_blank" className="hover:text-white transition-colors"><FaFacebookF /></a>
                        <a href="https://x.com/codegrip1" target="_blank" className="hover:text-white transition-colors"><FaTwitter /></a>
                        <a href="https://www.linkedin.com/company/codegriplko/home/" target="_blank" className="hover:text-white transition-colors"><FaLinkedinIn /></a>
                        <a href="https://www.instagram.com/codegrip_2015/" target="_blank" className="hover:text-white transition-colors"><FaInstagram /></a>
                    </div>
                </div>

                {/* RIGHT SIDE: Newsletter Section */}
                <div className="flex flex-col justify-start lg:pl-10">
                    <h2 className="text-xl font-semibold text-white mb-4">Newsletter</h2>
                    
                    <p className="text-sm leading-relaxed mb-6 text-gray-300 max-w-md">
                        To get the latest offers and discounts signup our free newsletter option.
                    </p>

                    {/* Form */}
                    <form className="flex flex-col gap-4 w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
                        {/* Input Field */}
                        <input 
                            type="email" 
                            placeholder="Enter Your E-mail Address" 
                            className="w-full bg-[#333333] text-sm text-gray-200 placeholder-gray-500 px-4 py-3 rounded-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                            required
                        />
                        
                        {/* Button & Warning Text Container */}
                        <div className="flex items-center gap-4 mt-2">
                            <button 
                                type="submit" 
                                className="bg-[#f97316] hover:bg-orange-600 text-white font-bold text-sm px-6 py-2.5 rounded-sm transition-colors uppercase tracking-wide"
                            >
                                Subscribe
                            </button>
                            <p className="text-[13px] text-gray-400 leading-tight">
                                Don't worry! <br /> Your e-mail won't be published.
                            </p>
                        </div>
                    </form>
                </div>

            </div>
        </footer>
    );
};