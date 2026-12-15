import { AboutUs } from "./AboutUs";
import {
  FiMessageSquare,
  FiTool,
  FiClock,
  FiTrendingUp,
  FiShare2,
  FiAward,
} from "react-icons/fi";

export default function Contact() {
  const queryTypes = [
    {
      icon: <FiMessageSquare />,
      title: "Basic or General Queries",
      desc: "You can ask any Basic query realated to Course and Schedule.",
    },
    {
      icon: <FiTool />,
      title: "Technical Support Queries",
      desc: "Experts are always available to answer the techinal queries related to any subject.",
    },
    {
      icon: <FiClock />,
      title: "Batch Timming Queries",
      desc: "You are free to ask Batch Timming related Queries.",
    },
    {
      icon: <FiTrendingUp />,
      title: "Course Content Queries",
      desc: "You can also ask All Courses content related Queries.",
    },
    {
      icon: <FiShare2 />,
      title: "Courses Price Queries",
      desc: "You can ask Fee Related queries.",
    },
    {
      icon: <FiAward />,
      title: "Placement Queries",
      desc: "You are free to ask Any Placement related queries.",
    },
  ];

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full h-62.5 md:h-75 flex items-center overflow-hidden">
        {/* Background Image with Opacity */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-300"
          style={{ backgroundImage: "url('/world.jpg')" }}
        ></div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs md:text-sm font-bold tracking-widest text-white mb-3 uppercase">
            <span>HOME</span>
            <span className="text-[#5cb85c] text-lg leading-none">»</span>
            <span className="text-white">CONTACT</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Contact
          </h1>
        </div>
      </section>

      {/* ================= CONTACT MAIN SECTION ================= */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          
          {/* LEFT SIDE: Queries Grid (7 columns on desktop) */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Select Your Queries & Write To Our Experts.
            </h2>
            <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-8 max-w-2xl">
              At Here you can Ask any queries related to your topics that are defined below.Our expert are always feel happy to query answer such problems. Please write to us.
            </p>

            {/* 2x3 Query Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
              {queryTypes.map((item, index) => (
                <div
                  key={index}
                  className="group flex items-start gap-4 p-5 bg-white border border-gray-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.06)] rounded-sm cursor-pointer transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-md "
                >
                  {/* Orange Icon */}
                  <div className="text-[#f97316] text-2xl md:text-3xl shrink-0 mt-1 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#22c55e]">
                    {item.icon}
                  </div>

                  {/* Text Content */}
                  <div>
                    <h3 className="text-sm md:text-base font-bold text-gray-800 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: Contact Form (5 columns on desktop) */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-white p-6 sm:p-8 shadow-[0_10px_40px_rgba(0,0,0,0.12)] rounded-sm border border-gray-50">
              <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-2">
                Contact Form
              </h3>
              <p className="text-gray-500 text-xs text-center leading-relaxed mb-6">
                Fill up the form. Your e-mail will not be published. <br />
                Required fields are marked by <span className="text-red-500">*</span>
              </p>

              <form className="flex flex-col gap-3.5">
                <input
                  type="text"
                  placeholder="Name*"
                  required
                  className="w-full border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#f97316] transition-colors"
                />
                <input
                  type="email"
                  placeholder="E-mail*"
                  required
                  className="w-full border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#f97316] transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Telephone*"
                  required
                  className="w-full border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#f97316] transition-colors"
                />
                <input
                  type="text"
                  placeholder="Courses looking for*"
                  required
                  className="w-full border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#f97316] transition-colors"
                />
                <textarea
                  rows="5"
                  placeholder="Write message*"
                  required
                  className="w-full border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#f97316] transition-colors resize-none"
                ></textarea>

                <button
                  type="submit"
                  className="bg-[#f97316] hover:bg-[#ea580c] text-white font-medium text-sm md:text-base tracking-wider px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* About Us */}
      <AboutUs />
    </>
  );
}