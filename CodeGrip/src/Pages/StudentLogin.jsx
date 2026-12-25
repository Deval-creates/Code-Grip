import { useState } from "react";
import { AboutUs } from "../components/AboutUs";

export default function StudentLogin() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            {/* Hero Section */}
            <section className="relative w-full h-62.5 md:h-75 flex items-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-300"
                    style={{ backgroundImage: "url('/world.jpg')" }}
                ></div>
                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2 text-xs md:text-sm font-bold tracking-widest text-white mb-3 uppercase">
                        <span>HOME</span>
                        <span className="text-[#5cb85c] text-lg leading-none">»</span>
                        <span className="text-white">STUDENT LOGIN</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
                        Student Login
                    </h1>
                </div>
            </section>

            {/* Login Form Section */}
            <section className="min-h-[60vh] flex items-center justify-center bg-gray-50 py-14 px-4">
                <div className="bg-white rounded-lg shadow-md border border-gray-200 w-full max-w-sm px-8 py-10">

                    {/* Logo */}
                    <div className="flex justify-center mb-3">
                        <img
                            src="/cg-55.png"
                            alt="CodeGrip Logo"
                            className="h-14 w-auto object-contain"
                        />
                    </div>

                    {/* Tagline */}
                    <p className="text-center text-sm text-gray-500 mb-7">
                        <span className="text-orange-500 font-medium">Sign in</span> to continue
                    </p>

                    {/* Form */}
                    <form onSubmit={(e) => e.preventDefault()}>

                        {/* Student ID */}
                        <div className="mb-4">
                            <label className="block text-sm text-gray-700 mb-1.5">
                                Student ID
                            </label>
                            <input
                                type="text"
                                placeholder="Student ID"
                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-300 transition"
                            />
                        </div>

                        {/* Password */}
                        <div className="mb-2">
                            <label className="block text-sm text-gray-700 mb-1.5">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="..........."
                                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-300 transition pr-10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        {/* Forgot Password */}
                        <div className="flex justify-end mb-6">
                            <a
                                href="#"
                                className="text-xs text-orange-500 hover:underline"
                            >
                                Forgot Password?
                            </a>
                        </div>

                        {/* Sign In Button */}
                        <button
                            type="submit"
                            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 rounded text-sm transition-colors duration-200"
                        >
                            Sign In
                        </button>

                    </form>
                </div>
            </section>
            <AboutUs/>
        </>
    );
}
