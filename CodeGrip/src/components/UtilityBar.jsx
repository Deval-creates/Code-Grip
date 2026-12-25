import { useState } from "react";
import { Link } from "react-router-dom";
import { GrLocation } from "react-icons/gr";
import { BsFillTelephoneFill } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import QuickEnquiry from "../Pages/QuickEnquiry";

export const UtilityBar = () => {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  return (
    <>
      <div className="bg-gray-900 text-white text-xs md:text-sm px-4 py-2 flex flex-col lg:flex-row justify-between items-center gap-2">
        {/* Location */}
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 hover:text-orange-400">
          <span className="text-orange-400">
            <GrLocation />
          </span>
          <span>Lucknow, Uttar Pradesh</span>
        </div>

        {/* Phone and Email */}
        <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6 ">
          {/* Phone */}
          <div className="flex flex-col md:flex-row items-center gap-2 hover:text-orange-400">
            <span className="text-orange-500">
              <BsFillTelephoneFill />
            </span>
            <span>0522-4004984 </span>
            <span className="hidden md:inline">|</span>
            <span>09415066016</span>
          </div>

          {/* Email */}
          <div className="flex flex-col md:flex-row items-center gap-1 md:gap-2 hover:text-orange-400">
            <span className="text-orange-500">
              <MdEmail size={19} />
            </span>
            <div>
              <span>contact@codegrip.in</span>
            </div>
            <span className="hidden md:inline">|</span>
            <div>
              <span>codegrip2015@gmail.com</span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-4 md:gap-6">
          <Link to="/admission" className="hover:text-orange-400 transition-colors">
            Admission
          </Link>
          <Link to="/student-login" className="hover:text-orange-400 transition-colors">
            Student Login
          </Link>
          <Link to="/apply-online" className="hover:text-orange-400 transition-colors">
            Apply Online
          </Link>

          {/* Quick Enquiry Button */}
          <button
            type="button"
            onClick={() => setIsEnquiryOpen(true)}
            className="hover:text-orange-400 transition-colors cursor-pointer"
          >
            Quick Enquiry
          </button>

          <Link to="/gallery" className="hover:text-orange-400 transition-colors">
            Gallery
          </Link>
        </div>
      </div>

      {/* Quick Enquiry Modal */}
      <QuickEnquiry
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />
    </>
  );
};