import { useState, useEffect, useRef } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { HiMenu } from "react-icons/hi";
import { Link } from "react-router-dom";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [openMobileDropdown, setOpenMobileDropdown] = useState(null); // 'courses' | 'branches' | null
    const navRef = useRef(null);

    const coursesList = [
        { name: "Java", path: "/course/java" },
        { name: ".Net", path: "/course/dotnet" },
        { name: "Python", path: "/course/python" },
        { name: "Big Data", path: "/course/bigdata" },
        { name: "Ethical Hacking", path: "/course/ethicalhacking" },
        { name: "Angular JS", path: "/course/angular" },
        { name: "PHP with SQL", path: "/course/phpwithsql" },
        { name: "C/C++", path: "/course/candcpp" },
        { name: "Oracle", path: "/course/oracle" },
        { name: "Website Development", path: "/course/webdesigning" },
        { name: "Digital Marketing", path: "/course/seo" },
    ];

    const branchesList = [
        { name: "Lucknow", path: "/branches/lucknow" },
        { name: "Banglore", path: "/branches/banglore" },
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setIsOpen(false);
                setOpenMobileDropdown(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const toggleMobileDropdown = (menu) => {
        setOpenMobileDropdown((prev) => (prev === menu ? null : menu));
    };

    const closeMobileMenu = () => {
        setIsOpen(false);
        setOpenMobileDropdown(null);
    };

    const underlineEffect = "absolute bottom-0 left-0 w-full h-[2px] bg-green-500 origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out";

    return (
        <nav ref={navRef} className="flex items-center justify-between px-6 py-2 bg-white shadow-sm sticky top-0 z-50">
            {/* Logo */}
            <div className="flex items-center">
                <Link to="/" onClick={closeMobileMenu}>
                    <img src="/cg-55.png" alt="code grip logo" className="h-12 w-auto" />
                </Link>
            </div>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-6 lg:gap-8 text-gray-600 font-medium text-sm">
                
                <Link to="/" className="relative group hover:text-green-500 transition-colors py-2">
                    Home
                    <span className={underlineEffect}></span>
                </Link>
                
                <Link to="/itservices" className="relative group hover:text-green-500 transition-colors py-2">
                    IT Services
                    <span className={underlineEffect}></span>
                </Link>

                {/* Training Courses Dropdown (Desktop Hover) */}
                <div className="relative group cursor-pointer">
                    <div className="flex items-center hover:text-green-500 transition-colors py-2 gap-1">
                        <span>Training Courses</span>
                        <IoMdArrowDropdown className="transition-transform duration-300 group-hover:rotate-180" />
                    </div>
                    <span className={underlineEffect}></span>

                    <div className="absolute top-full left-0 mt-1 w-56 bg-white shadow-xl rounded-b-md border-t-2 border-green-500 transition-all duration-300 overflow-hidden z-50 opacity-0 invisible max-h-0 group-hover:opacity-100 group-hover:visible group-hover:max-h-125">
                        <ul className="py-2 flex flex-col">
                            {coursesList.map((course) => (
                                <Link 
                                    key={course.name}
                                    to={course.path} 
                                    className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 transition-colors"
                                >
                                    {course.name}
                                </Link>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Branches Dropdown (Desktop Hover) */}
                <div className="relative group cursor-pointer">
                    <div className="flex items-center hover:text-green-500 transition-colors py-2 gap-1">
                        <span>Branches</span>
                        <IoMdArrowDropdown className="transition-transform duration-300 group-hover:rotate-180" />
                    </div>
                    <span className={underlineEffect}></span>

                    <div className="absolute top-full left-0 mt-1 w-40 bg-white shadow-xl rounded-b-md border-t-2 border-green-500 transition-all duration-300 overflow-hidden z-50 opacity-0 invisible max-h-0 group-hover:opacity-100 group-hover:visible group-hover:max-h-50">
                        <ul className="py-2 flex flex-col">
                            {branchesList.map((branch) => (
                                <Link 
                                    key={branch.name}
                                    to={branch.path} 
                                    className="px-6 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-green-500 transition-colors"
                                >
                                    {branch.name}
                                </Link>
                            ))}
                        </ul>
                    </div>
                </div>

                <Link to="/faculty" className="relative group hover:text-green-500 transition-colors py-2">
                    Faculty
                    <span className={underlineEffect}></span>
                </Link>
                
                <Link to="/gallery" className="relative group hover:text-green-500 transition-colors py-2">
                    Gallery
                    <span className={underlineEffect}></span>
                </Link>
                
                <Link to="/career" className="relative group hover:text-green-500 transition-colors py-2">
                    Career
                    <span className={underlineEffect}></span>
                </Link>
                
                <Link to="/contact" className="relative group hover:text-green-500 transition-colors py-2">
                    Contact
                    <span className={underlineEffect}></span>
                </Link>
            </div>

            {/* Desktop Button */}
            <div>
                <button className="hidden lg:block rounded-full bg-[#7c3aed] text-white text-sm font-sans font-semibold px-6 py-2 hover:cursor-pointer hover:bg-[#6d28d9] transition-colors">
                    ENROLL NOW
                </button>
            </div>

            {/* Mobile Hamburger */}
            <div 
                onClick={() => {
                    setIsOpen(!isOpen);
                    setOpenMobileDropdown(null);
                }} 
                className="block lg:hidden text-2xl cursor-pointer text-gray-700"
            >
                <HiMenu />
            </div>

            {/* Mobile Menu */}
            <div 
                className={`absolute top-full right-4 mt-2 w-64 bg-white shadow-xl flex flex-col items-center py-3 px-3 gap-1 lg:hidden border border-gray-100 rounded-2xl text-sm z-50 origin-top-right transition-all duration-300 ease-in-out max-h-[85vh] overflow-y-auto ${
                    isOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
                }`}
            >
                <Link to="/" onClick={closeMobileMenu} className="text-gray-600 hover:text-green-500 font-medium w-full text-center py-1.5 border-b border-gray-50">
                    Home
                </Link>

                <Link to="/itservices" onClick={closeMobileMenu} className="text-gray-600 hover:text-green-500 font-medium w-full text-center py-1.5 border-b border-gray-50">
                    IT Services
                </Link>

                {/* Mobile Training Courses Dropdown */}
                <div className="w-full border-b border-gray-50">
                    <button 
                        onClick={() => toggleMobileDropdown("courses")}
                        className="flex items-center justify-between w-full text-gray-600 hover:text-green-500 font-medium py-1.5 px-1"
                    >
                        <span className="mx-auto pl-4">Training Courses</span>
                        <IoMdArrowDropdown 
                            className={`text-lg transition-transform duration-300 ${
                                openMobileDropdown === "courses" ? "rotate-180 text-green-500" : ""
                            }`} 
                        />
                    </button>

                    {/* Courses Submenu */}
                    <div 
                        className={`overflow-hidden transition-all duration-300 bg-gray-50/70 rounded-lg ${
                            openMobileDropdown === "courses" ? "max-h-80 overflow-y-auto py-1 mb-1" : "max-h-0"
                        }`}
                    >
                        {coursesList.map((course) => (
                            <Link
                                key={course.name}
                                to={course.path}
                                onClick={closeMobileMenu}
                                className="block px-4 py-1.5 text-xs text-gray-600 hover:text-green-600 hover:bg-gray-100 transition-colors text-center"
                            >
                                {course.name}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Mobile Branches Dropdown */}
                <div className="w-full border-b border-gray-50">
                    <button 
                        onClick={() => toggleMobileDropdown("branches")}
                        className="flex items-center justify-between w-full text-gray-600 hover:text-green-500 font-medium py-1.5 px-1"
                    >
                        <span className="mx-auto pl-4">Branches</span>
                        <IoMdArrowDropdown 
                            className={`text-lg transition-transform duration-300 ${
                                openMobileDropdown === "branches" ? "rotate-180 text-green-500" : ""
                            }`} 
                        />
                    </button>

                    {/* Branches Submenu */}
                    <div 
                        className={`overflow-hidden transition-all duration-300 bg-gray-50/70 rounded-lg ${
                            openMobileDropdown === "branches" ? "max-h-40 py-1 mb-1" : "max-h-0"
                        }`}
                    >
                        {branchesList.map((branch) => (
                            <Link
                                key={branch.name}
                                to={branch.path}
                                onClick={closeMobileMenu}
                                className="block px-4 py-1.5 text-xs text-gray-600 hover:text-green-600 hover:bg-gray-100 transition-colors text-center"
                            >
                                {branch.name}
                            </Link>
                        ))}
                    </div>
                </div>

                <Link to="/faculty" onClick={closeMobileMenu} className="text-gray-600 hover:text-green-500 font-medium w-full text-center py-1.5 border-b border-gray-50">
                    Faculty
                </Link>
                <Link to="/gallery" onClick={closeMobileMenu} className="text-gray-600 hover:text-green-500 font-medium w-full text-center py-1.5 border-b border-gray-50">
                    Gallery
                </Link>
                <Link to="/career" onClick={closeMobileMenu} className="text-gray-600 hover:text-green-500 font-medium w-full text-center py-1.5 border-b border-gray-50">
                    Career
                </Link>
                <Link to="/contact" onClick={closeMobileMenu} className="text-gray-600 hover:text-green-500 font-medium w-full text-center py-1.5">
                    Contact
                </Link>

                <div className="mt-2 w-full flex justify-center pb-1">
                    <button 
                        onClick={closeMobileMenu}
                        className="rounded-full bg-[#7c3aed] text-white text-sm font-semibold px-4 py-2 hover:cursor-pointer hover:bg-[#6d28d9] transition-colors w-full shadow-md"
                    >
                        ENROLL NOW
                    </button>
                </div>
            </div>
        </nav>
    );
};