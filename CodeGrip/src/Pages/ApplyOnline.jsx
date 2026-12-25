import { useState } from "react";
import {AboutUs} from "../components/AboutUs"
const DEGREES = ["B.E / B.Tech", "M.E / M.Tech", "MSc", "MCA", "BCA", "Diploma", "Other"];

const SPECIALIZATIONS = [
    "ECE", "EEE", "EIE", "Electronics", "CSE", "IT",
    "Mechatronics", "Instrumentation", "Computer Science", "Other",
];

const YEARS = Array.from({ length: 15 }, (_, i) => (new Date().getFullYear() - i).toString());

const STATES = [
    "Andhra Pradesh", "Telangana", "Karnataka", "Tamil Nadu", "Kerala",
    "Maharashtra", "Delhi", "Uttar Pradesh", "Gujarat", "Rajasthan",
    "West Bengal", "Madhya Pradesh", "Punjab", "Haryana", "Other",
];

const LOCATIONS = ["Hyderabad", "Bangalore", "Chennai", "Online"];

export default function ApplyOnline() {
    const [form, setForm] = useState({
        course: "Embedded Systems",
        fullName: "",
        email: "",
        mobile: "",
        degree: "",
        specialization: "",
        yop: "",
        marks: "",
        state: "",
        preferredLocation: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    const inputClass =
        "w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 placeholder-gray-400 bg-white focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-300 transition";

    const selectClass =
        "w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-500 bg-white focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-300 transition appearance-none";

    const labelClass = "text-sm font-semibold text-orange-500 pt-2";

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
                        <span className="text-white">ONLINE REGISTRATION</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
                        Online Scholarship Test Registration
                    </h1>
                </div>
            </section>

            {/* Form Section */}
            <section className="bg-gray-800 py-12 px-4">
                <div className="max-w-3xl mx-auto">

                    {/* Notes */}
                    <div className="mb-6">
                        <p className="text-sm text-gray-300 mb-1">
                            <span className="font-bold text-white">Note:</span> Fields marked with * are mandatory.
                        </p>
                        <p className="text-sm text-gray-300">
                            Please Enter OTP to Complete the Registration in case of any problem while applying, Email your details to{" "}
                            <a href="mailto:admissions@vectorindia.org" className="text-orange-400 hover:underline">
                                admissions@vectorindia.org
                            </a>
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit}>

                        {/* Course Applied */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-x-6 gap-y-1 items-start mb-5">
                            <label className={labelClass}>Course Applied*</label>
                            <div className="flex flex-col gap-2 pt-1">
                                {["Embedded Systems", "Data Science with Generative AI & Agentic Systems", "Generative AI & Agentic Systems"].map((course) => (
                                    <label key={course} className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="course"
                                            value={course}
                                            checked={form.course === course}
                                            onChange={handleChange}
                                            className="accent-orange-500 w-4 h-4"
                                        />
                                        <span className="text-sm text-gray-200">{course}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Full Name */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-x-6 gap-y-1 items-center mb-4">
                            <label className={labelClass}>
                                Full Name*{" "}
                                <span className="text-gray-400 font-normal text-xs block leading-tight">
                                    (Preferably as per Aadhar/10th Class Certificate)
                                </span>
                            </label>
                            <input
                                type="text"
                                name="fullName"
                                value={form.fullName}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />
                        </div>

                        {/* Email */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-x-6 gap-y-1 items-center mb-4">
                            <label className={labelClass}>Email ID*</label>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />
                        </div>

                        {/* Mobile */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-x-6 gap-y-1 items-center mb-4">
                            <label className={labelClass}>Mobile*</label>
                            <input
                                type="tel"
                                name="mobile"
                                value={form.mobile}
                                onChange={handleChange}
                                placeholder="Example: 9866666699"
                                className={inputClass}
                                required
                            />
                        </div>

                        {/* Degree */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-x-6 gap-y-1 items-center mb-4">
                            <label className={labelClass}>Degree*</label>
                            <div className="relative">
                                <select
                                    name="degree"
                                    value={form.degree}
                                    onChange={handleChange}
                                    className={selectClass}
                                    required
                                >
                                    <option value="" disabled>Select</option>
                                    {DEGREES.map((d) => (
                                        <option key={d} value={d}>{d}</option>
                                    ))}
                                </select>
                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▾</span>
                            </div>
                        </div>

                        {/* Specialization */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-x-6 gap-y-1 items-center mb-4">
                            <label className={labelClass}>Specialization*</label>
                            <div className="relative">
                                <select
                                    name="specialization"
                                    value={form.specialization}
                                    onChange={handleChange}
                                    className={selectClass}
                                    required
                                >
                                    <option value="" disabled>Select</option>
                                    {SPECIALIZATIONS.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▾</span>
                            </div>
                        </div>

                        {/* YOP */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-x-6 gap-y-1 items-center mb-4">
                            <label className={labelClass}>YOP*</label>
                            <div className="relative">
                                <select
                                    name="yop"
                                    value={form.yop}
                                    onChange={handleChange}
                                    className={selectClass}
                                    required
                                >
                                    <option value="" disabled>Select Year of Passing</option>
                                    {YEARS.map((y) => (
                                        <option key={y} value={y}>{y}</option>
                                    ))}
                                </select>
                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▾</span>
                            </div>
                        </div>

                        {/* % of Marks */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-x-6 gap-y-1 items-center mb-4">
                            <label className={labelClass}>% of Marks*</label>
                            <input
                                type="number"
                                name="marks"
                                value={form.marks}
                                onChange={handleChange}
                                min="0"
                                max="100"
                                className={inputClass}
                                required
                            />
                        </div>

                        {/* State */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-x-6 gap-y-1 items-center mb-4">
                            <label className={labelClass}>State*</label>
                            <div className="relative">
                                <select
                                    name="state"
                                    value={form.state}
                                    onChange={handleChange}
                                    className={selectClass}
                                    required
                                >
                                    <option value="" disabled>Select State</option>
                                    {STATES.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▾</span>
                            </div>
                        </div>

                        {/* Preferred Location */}
                        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-x-6 gap-y-1 items-center mb-8">
                            <label className={labelClass}>Preferred Location*</label>
                            <div className="relative">
                                <select
                                    name="preferredLocation"
                                    value={form.preferredLocation}
                                    onChange={handleChange}
                                    className={selectClass}
                                    required
                                >
                                    <option value="" disabled>Select Preferred Location</option>
                                    {LOCATIONS.map((l) => (
                                        <option key={l} value={l}>{l}</option>
                                    ))}
                                </select>
                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▾</span>
                            </div>
                        </div>

                        {/* Register Button */}
                        <div className="flex justify-center">
                            <button
                                type="submit"
                                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-14 py-2.5 rounded text-sm transition-colors duration-200 hover:cursor-pointer" 
                            >
                                Register
                            </button>
                        </div>

                    </form>
                </div>
            </section>
            <AboutUs/>
        </>
    );
}
