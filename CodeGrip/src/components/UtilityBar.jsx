import { GrLocation } from "react-icons/gr";
import { BsFillTelephoneFill } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
export const UtilityBar = () => {
    return(
        <>
            <div className="bg-gray-900 text-white text-xs md:text-sm px-4 py-2 flex flex-col lg:flex-row justify-between items-center gap-2"> 
                {/* Location */}
                <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 hover:text-orange-400">
                    <span className="text-orange-400"><GrLocation /></span>
                    <span>Lucknow, Uttar Pradesh</span>
                </div>
                {/* Phone and Email */}
                <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6 ">
                    {/* Phone */}
                    <div className="flex flex-col md:flex-row items-center gap-2 hover:text-orange-400">
                        <span className="text-orange-500"><BsFillTelephoneFill /></span>
                        <span>0522-4004984 </span>
                        <span className="hidden md:inline">|</span>
                        <span>09415066016</span>
                    </div>
                    {/* Email */}
                    <div className="flex flex-col md:flex-row items-center gap-1 md:gap-2 hover:text-orange-400">
                        <span className="text-orange-500"><MdEmail size={19} /></span>
                        <div>
                            <span>contact@codegrip.in</span>
                        </div>
                        <span className="hidden md:inline">|</span>
                        <div>
                            <span>codegrip2015@gmail.com</span>
                        </div>
                    </div>
                </div>
                {/* Social Icons */}
                <div className="flex items-center gap-4 mt-2 md:mt-0">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 text-slate-300 hover:bg-blue-600 hover:text-white hover:cursor-pointer transition-all duration-300 hover:scale-110">
                        <a href="https://www.facebook.com/people/Codegrip/100063570296628/#" target="_blank">
                            <FaFacebook />
                        </a>
                    </span>
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 text-slate-300 hover:bg-slate-600 hover:text-white hover:cursor-pointer transition-all duration-300 hover:scale-110">
                        <a href="https://x.com/codegrip1" target="_blank">
                            <FaXTwitter />
                        </a>
                    </span>
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 text-slate-300 hover:bg-blue-700 hover:text-white hover:cursor-pointer transition-all duration-300 hover:scale-110">
                        <a href="https://www.linkedin.com/company/codegriplko/home/" target="_blank">
                            <FaLinkedin />
                        </a>
                    </span>
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 text-slate-300 hover:bg-red-600 hover:text-white hover:cursor-pointer transition-all duration-300 hover:scale-110">
                        <a href="https://www.instagram.com/codegrip_2015/" target="_blank">
                            <FaInstagram />
                        </a>
                    </span>
                </div>
            </div>
        </>
    )
}