import { useState, useEffect, useRef } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { HiMenu } from "react-icons/hi";
import { Link, useLocation } from "react-router-dom";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
    const navRef = useRef(null);
    const location = useLocation();
    const pathname = location.pathname;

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

    
    useEffect(() => {
        setIsOpen(false);
        setOpenMobileDropdown(null);
    }, [pathname]);

    const toggleMobileDropdown = (menu) => {
        setOpenMobileDropdown((prev) => (prev === menu ? null : menu));
    };

    const closeMobileMenu = () => {
        setIsOpen(false);
        setOpenMobileDropdown(null);
    };

    
    const isLinkActive = (path) => {
        if (path === "/") return pathname === "/";
        return pathname.startsWith(path);
    };

    
    const getUnderlineClass = (active) =>
        `absolute bottom-0 left-0 w-full h-[2px] bg-green-500 origin-center transition-transform duration-300 ease-out ${
            active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`;

    
    const getMobileLinkClass = (active) =>
        `font-medium w-full text-center py-1.5 border-b border-gray-50 transition-colors ${
            active ? "text-green-500 font-bold" : "text-gray-600 hover:text-green-500"
        }`;

    const isCoursesActive = pathname.startsWith("/course");
    const isBranchesActive = pathname.startsWith("/branches");

    return (
        <nav ref={navRef} className="flex items-center justify-between px-6 py-2 bg-white shadow-sm sticky top-0 z-50">
            {/* Logo */}
            <div className="flex items-center transition-all duration-300 transform hover:scale-115">
                <Link to="/" onClick={closeMobileMenu}>
                    <img src="/cg-55.png" alt="code grip logo" className="h-12 w-auto" />
                </Link>
            </div>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-6 lg:gap-8 text-gray-600 font-medium text-sm">
                
                <Link 
                    to="/" 
                    className={`relative group transition-colors py-2 ${
                        isLinkActive("/") ? "text-green-500" : "hover:text-green-500"
                    }`}
                >
                    Home
                    <span className={getUnderlineClass(isLinkActive("/"))}></span>
                </Link>
                <Link 
                    to="/about" 
                    className={`relative group transition-colors py-2 ${
                        isLinkActive("/about") ? "text-green-500" : "hover:text-green-500"
                    }`}
                >
                    About Us
                    <span className={getUnderlineClass(isLinkActive("/about"))}></span>
                </Link>
                
                <Link 
                    to="/itservices" 
                    className={`relative group transition-colors py-2 ${
                        isLinkActive("/itservices") ? "text-green-500" : "hover:text-green-500"
                    }`}
                >
                    IT Services
                    <span className={getUnderlineClass(isLinkActive("/itservices"))}></span>
                </Link>

                {/* Training Courses Dropdown (Desktop Hover) */}
                <div className="relative group cursor-pointer">
                    <div 
                        className={`flex items-center transition-colors py-2 gap-1 ${
                            isCoursesActive ? "text-green-500" : "hover:text-green-500"
                        }`}
                    >
                        <span>Training Courses</span>
                        <IoMdArrowDropdown className="transition-transform duration-300 group-hover:rotate-180" />
                    </div>
                    <span className={getUnderlineClass(isCoursesActive)}></span>

                    <div className="absolute top-full left-0 mt-1 w-56 bg-white shadow-xl rounded-b-md border-t-2 border-green-500 transition-all duration-300 overflow-hidden z-50 opacity-0 invisible max-h-0 group-hover:opacity-100 group-hover:visible group-hover:max-h-125">
                        <ul className="py-2 flex flex-col">
                            {coursesList.map((course) => (
                                <Link 
                                    key={course.name}
                                    to={course.path} 
                                    className={`px-4 py-2 text-sm transition-colors ${
                                        pathname === course.path 
                                            ? "text-green-500 bg-gray-50 font-semibold" 
                                            : "text-gray-600 hover:bg-gray-50 hover:text-green-500"
                                    }`}
                                >
                                    {course.name}
                                </Link>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Branches Dropdown (Desktop Hover) */}
                <div className="relative group cursor-pointer">
                    <div 
                        className={`flex items-center transition-colors py-2 gap-1 ${
                            isBranchesActive ? "text-green-500" : "hover:text-green-500"
                        }`}
                    >
                        <span>Branches</span>
                        <IoMdArrowDropdown className="transition-transform duration-300 group-hover:rotate-180" />
                    </div>
                    <span className={getUnderlineClass(isBranchesActive)}></span>

                    <div className="absolute top-full left-0 mt-1 w-40 bg-white shadow-xl rounded-b-md border-t-2 border-green-500 transition-all duration-300 overflow-hidden z-50 opacity-0 invisible max-h-0 group-hover:opacity-100 group-hover:visible group-hover:max-h-50">
                        <ul className="py-2 flex flex-col">
                            {branchesList.map((branch) => (
                                <Link 
                                    key={branch.name}
                                    to={branch.path} 
                                    className={`px-6 py-2 text-sm transition-colors ${
                                        pathname === branch.path 
                                            ? "text-green-500 bg-gray-50 font-semibold" 
                                            : "text-gray-600 hover:bg-gray-50 hover:text-green-500"
                                    }`}
                                >
                                    {branch.name}
                                </Link>
                            ))}
                        </ul>
                    </div>
                </div>

                <Link 
                    to="/faculty" 
                    className={`relative group transition-colors py-2 ${
                        isLinkActive("/faculty") ? "text-green-500" : "hover:text-green-500"
                    }`}
                >
                    Faculty
                    <span className={getUnderlineClass(isLinkActive("/faculty"))}></span>
                </Link>
                
                <Link 
                    to="/gallery" 
                    className={`relative group transition-colors py-2 ${
                        isLinkActive("/gallery") ? "text-green-500" : "hover:text-green-500"
                    }`}
                >
                    Gallery
                    <span className={getUnderlineClass(isLinkActive("/gallery"))}></span>
                </Link>
                
                <Link 
                    to="/career" 
                    className={`relative group transition-colors py-2 ${
                        isLinkActive("/career") ? "text-green-500" : "hover:text-green-500"
                    }`}
                >
                    Career
                    <span className={getUnderlineClass(isLinkActive("/career"))}></span>
                </Link>
                
                <Link 
                    to="/contact" 
                    className={`relative group transition-colors py-2 ${
                        isLinkActive("/contact") ? "text-green-500" : "hover:text-green-500"
                    }`}
                >
                    Contact
                    <span className={getUnderlineClass(isLinkActive("/contact"))}></span>
                </Link>
            </div>

            {/* Desktop Button */}
            <div>
                <Link 
                    to="/enroll"
                    className={`hidden lg:block rounded-full text-white text-sm font-sans font-semibold px-6 py-2 transition-colors ${
                        isLinkActive("/enroll") 
                            ? "bg-green-500" 
                            : "bg-[#7c3aed] hover:bg-[#6d28d9]"
                    }`}
                >
                    ENROLL NOW
                </Link>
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
                <Link to="/" onClick={closeMobileMenu} className={getMobileLinkClass(isLinkActive("/"))}>
                    Home
                </Link>

                <Link to="/itservices" onClick={closeMobileMenu} className={getMobileLinkClass(isLinkActive("/itservices"))}>
                    IT Services
                </Link>

                {/* Mobile Training Courses Dropdown */}
                <div className="w-full border-b border-gray-50">
                    <button 
                        onClick={() => toggleMobileDropdown("courses")}
                        className={`flex items-center justify-between w-full font-medium py-1.5 px-1 ${
                            isCoursesActive ? "text-green-500 font-bold" : "text-gray-600 hover:text-green-500"
                        }`}
                    >
                        <span className="mx-auto pl-4">Training Courses</span>
                        <IoMdArrowDropdown 
                            className={`text-lg transition-transform duration-300 ${
                                openMobileDropdown === "courses" || isCoursesActive ? " text-green-500" : ""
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
                                className={`block px-4 py-1.5 text-xs transition-colors text-center ${
                                    pathname === course.path
                                        ? "text-green-600 font-bold bg-gray-100"
                                        : "text-gray-600 hover:text-green-600 hover:bg-gray-100"
                                }`}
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
                        className={`flex items-center justify-between w-full font-medium py-1.5 px-1 ${
                            isBranchesActive ? "text-green-500 font-bold" : "text-gray-600 hover:text-green-500"
                        }`}
                    >
                        <span className="mx-auto pl-4">Branches</span>
                        <IoMdArrowDropdown 
                            className={`text-lg transition-transform duration-300 ${
                                openMobileDropdown === "branches" || isBranchesActive ? " text-green-500" : ""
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
                                className={`block px-4 py-1.5 text-xs transition-colors text-center ${
                                    pathname === branch.path
                                        ? "text-green-600 font-bold bg-gray-100"
                                        : "text-gray-600 hover:text-green-600 hover:bg-gray-100"
                                }`}
                            >
                                {branch.name}
                            </Link>
                        ))}
                    </div>
                </div>

                <Link to="/faculty" onClick={closeMobileMenu} className={getMobileLinkClass(isLinkActive("/faculty"))}>
                    Faculty
                </Link>
                <Link to="/gallery" onClick={closeMobileMenu} className={getMobileLinkClass(isLinkActive("/gallery"))}>
                    Gallery
                </Link>
                <Link to="/career" onClick={closeMobileMenu} className={getMobileLinkClass(isLinkActive("/career"))}>
                    Career
                </Link>
                <Link to="/contact" onClick={closeMobileMenu} className={getMobileLinkClass(isLinkActive("/contact"))}>
                    Contact
                </Link>

                <div className="mt-2 w-full flex justify-center pb-1">
                    <Link 
                        to="/enroll"
                        onClick={closeMobileMenu}
                        className={`rounded-full text-white text-sm font-semibold px-4 py-2 transition-colors w-full shadow-md text-center ${
                            isLinkActive("/enroll") ? "bg-green-500" : "bg-[#7c3aed] hover:bg-[#6d28d9]"
                        }`}
                    >
                        ENROLL NOW
                    </Link>
                </div>
            </div>
        </nav>
    );
};