import { useState, useEffect, useRef } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { HiMenu } from "react-icons/hi";
import {Link} from "react-router-dom";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navRef = useRef(null);

    const mobileLinks = ["Home", "IT Services", "Training Courses", "Branches", "Faculty", "Gallery", "Career", "Contact"];
    const coursesData = ["Java", ".Net", "Python", "Big Data", "Ethical Hacking", "Angular JS", "PHP with SQL", "C/C++", "Oracle", "Website Development", "Digital Marketing"];
    const branchesData = ["Lucknow", "Banglore"];

    
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    
    const underlineEffect = "absolute bottom-0 left-0 w-full h-[2px] bg-green-500 origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out";

    return (
        <nav ref={navRef} className="flex items-center justify-between px-6 py-2 bg-white shadow-sm sticky top-0 z-50">
            {/* Logo */}
            <div className="flex items-center">
                <img src="/cg-55.png" alt="code grip logo" className="h-12 w-auto" />
            </div>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-6 lg:gap-8 text-gray-600 font-medium text-sm">
                
                <a href="/" className="relative group hover:text-green-500 transition-colors py-2">
                    Home
                    <span className={underlineEffect}></span>
                </a>
                
                <Link to="/itservices" className="relative group hover:text-green-500 transition-colors py-2">
                    IT Services
                    <span className={underlineEffect}></span>
                </Link>

                {/* Training Courses Dropdown (Hover) */}
                <div className="relative group cursor-pointer">
                    <div className="flex items-center hover:text-green-500 transition-colors py-2 gap-1">
                        <span>Training Courses</span>
                        <IoMdArrowDropdown className="transition-transform duration-300 group-hover:rotate-180" />
                    </div>
                    {/* Underline */}
                    <span className={underlineEffect}></span>

                    {/* Dropdown Menu */}
                    <div className="absolute top-full left-0 mt-1 w-56 bg-white shadow-xl rounded-b-md border-t-2 border-green-500 transition-all duration-300 overflow-hidden z-50 opacity-0 invisible max-h-0 group-hover:opacity-100 group-hover:visible group-hover:max-h-125">
                        <ul className="py-2 flex flex-col">
                            
                            <Link to="/course/java" className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 transition-colors">Java</Link>
                            <Link to="/course/dotnet" className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 transition-colors">.Net</Link>
                            <Link to="/course/python" className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 transition-colors">Python</Link>
                            <Link to="/course/ethicalhacking" className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 transition-colors">Ethical Hacking</Link> 
                            <Link to="/angular" className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 transition-colors">Angular</Link> 
                            <Link to="/phpwithsql" className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 transition-colors">PHP with SQL</Link> 
                            <Link to="/candcpp" className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 transition-colors">C/C++</Link> 
                            <Link to="/oracle" className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 transition-colors">Oracle</Link> 
                            <Link to="/webdesigning" className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 transition-colors">Web Development</Link> 
                            <Link to="/seo" className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 transition-colors">Digital Marketing</Link> 
                        </ul>
                    </div>
                </div>

                {/* Branches Dropdown (Hover) */}
                <div className="relative group cursor-pointer">
                    <div className="flex items-center hover:text-green-500 transition-colors py-2 gap-1">
                        <span>Branches</span>
                        <IoMdArrowDropdown className="transition-transform duration-300 group-hover:rotate-180" />
                    </div>
                    {/* Underline */}
                    <span className={underlineEffect}></span>

                    {/* Dropdown Menu */}
                    <div className="absolute top-full left-0 mt-1 w-40 bg-white shadow-xl rounded-b-md border-t-2 border-green-500 transition-all duration-300 overflow-hidden z-50 opacity-0 invisible max-h-0 group-hover:opacity-100 group-hover:visible group-hover:max-h-50">
                        <ul className="py-2 flex flex-col">
                            {branchesData.map((branch) => (
                                <a key={branch} href="/" className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 transition-colors">
                                    {branch}
                                </a>
                            ))}
                        </ul>
                    </div>
                </div>

                <a href="/" className="relative group hover:text-green-500 transition-colors py-2">
                    Faculty
                    <span className={underlineEffect}></span>
                </a>
                
                <a href="/" className="relative group hover:text-green-500 transition-colors py-2">
                    Gallery
                    <span className={underlineEffect}></span>
                </a>
                
                <a href="/" className="relative group hover:text-green-500 transition-colors py-2">
                    Career
                    <span className={underlineEffect}></span>
                </a>
                
                <a href="/" className="relative group hover:text-green-500 transition-colors py-2">
                    Contact
                    <span className={underlineEffect}></span>
                </a>

            </div>

            {/* Desktop Button */}
            <div>
                <button className="hidden lg:block rounded-full bg-[#7c3aed] text-white text-sm font-sans font-semibold px-6 py-2 hover:cursor-pointer hover:bg-[#6d28d9] transition-colors">
                    ENROLL NOW
                </button>
            </div>

            {/* Mobile Hamburger */}
            <div 
                onClick={() => setIsOpen(!isOpen)} 
                className="block lg:hidden text-2xl cursor-pointer text-gray-700"
            >
                <HiMenu />
            </div>

            {/* Mobile Menu (Compact & Scrollable) */}
            <div 
                className={`absolute top-full right-4 mt-2 w-48 bg-white shadow-xl flex flex-col items-center py-3 px-3 gap-1.5 lg:hidden border border-gray-100 rounded-2xl text-[13px] z-50 origin-top-right transition-all duration-300 ease-in-out max-h-[85vh] overflow-y-auto ${
                    isOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
                }`}
            >
                {mobileLinks.map((link) => (
                    <a 
                        key={link} 
                        href="/" 
                        onClick={() => setIsOpen(false)}
                        className="text-gray-600 hover:text-green-500 font-medium w-full text-center py-1 transition-colors"
                    >
                        {link}
                    </a>
                ))}
                <div className="mt-2 w-full flex justify-center pb-1">
                    <button 
                        onClick={() => setIsOpen(false)}
                        className="rounded-full bg-[#7c3aed] text-white text-sm font-semibold px-4 py-2 hover:cursor-pointer hover:bg-[#6d28d9] transition-colors w-full shadow-md"
                    >
                        ENROLL NOW
                    </button>
                </div>
            </div>
        </nav>
    );
};