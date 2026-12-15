import { AboutUs } from "./AboutUs";

export default function EnrollmentForm() {
  const coursesList = [
    "Java",
    ".Net",
    "Python",
    "Big Data",
    "Ethical Hacking",
    "Angular JS",
    "PHP with SQL",
    "C/C++",
    "Oracle",
    "Website Development",
    "Digital Marketing",
  ];

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full h-62.5 md:h-75 flex items-center overflow-hidden bg-gray-50">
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
            <span className="text-white">MAKE AN ENROLLMENT</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Online Enrollment
          </h1>
        </div>
      </section>

      {/* ================= ENROLLMENT FORM SECTION ================= */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto bg-white border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.12)] rounded-sm p-6 sm:p-10">
          
          {/* Heading */}
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Online Enrollment Form
            </h2>
            <p className="text-gray-500 text-xs md:text-sm">
              Fill up the form. Your e-mail will not be published. Required fields are marked by{" "}
              <span className="text-red-600 font-bold">*</span>
            </p>
          </div>

          {/* Form Grid */}
          <form className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            
            {/* Name */}
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-700 mb-1.5">
                Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                placeholder="Name*"
                required
                className="w-full border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#f97316] transition-colors"
              />
            </div>

            {/* Year */}
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-700 mb-1.5">
                Year <span className="text-red-600">*</span>
              </label>
              <select
                required
                defaultValue=""
                className="w-full border border-gray-200 px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:border-[#f97316] transition-colors"
              >
                <option value="" disabled>
                  Choose...
                </option>
                <option value="1 Year">1 Year</option>
                <option value="2 Year">2 Year</option>
                <option value="3 Year">3 Year</option>
                <option value="4 Year">4 Year</option>
              </select>
            </div>

            {/* Course/Branch */}
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-700 mb-1.5">
                Course/Branch <span className="text-red-600">*</span>{" "}
                <span className="text-[11px] text-gray-500 font-normal">
                  ( Branch is for B.Tech and Diploma only )
                </span>
              </label>
              <input
                type="text"
                placeholder="B.Tech/B.C.A/M.C.A/P.G.D.C.A/Diploma"
                required
                className="w-full border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#f97316] transition-colors"
              />
            </div>

            {/* College */}
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-700 mb-1.5">
                College <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                placeholder="College*"
                required
                className="w-full border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#f97316] transition-colors"
              />
            </div>

            {/* Email Address */}
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-700 mb-1.5">
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                placeholder="E-mail*"
                required
                className="w-full border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#f97316] transition-colors"
              />
            </div>

            {/* Mobile Number */}
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-700 mb-1.5">
                Mobile Number <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                placeholder="Mobile Number*"
                required
                className="w-full border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#f97316] transition-colors"
              />
            </div>

            {/* Address (Left column only, jaisa screenshot mein hai) */}
            <div className="flex flex-col md:col-span-1">
              <label className="text-xs font-medium text-gray-700 mb-1.5">
                Address <span className="text-red-600">*</span>
              </label>
              <textarea
                rows="3"
                placeholder="Address*"
                required
                className="w-full border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#f97316] transition-colors resize-none"
              ></textarea>
            </div>

            {/* Empty div for spacing on desktop right side of Address */}
            <div className="hidden md:block"></div>

            {/* Course Looking For */}
            <div className="flex flex-col md:col-span-1">
              <label className="text-xs font-medium text-gray-700 mb-1.5">
                Course Looking For <span className="text-red-600">*</span>
              </label>
              <select
                required
                defaultValue=""
                className="w-full border border-gray-200 px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:border-[#f97316] transition-colors"
              >
                <option value="" disabled>
                  Select course for enrollment
                </option>
                {coursesList.map((course, idx) => (
                  <option key={idx} value={course}>
                    {course}
                  </option>
                ))}
              </select>
            </div>

            {/* Register Button (Bottom Right) */}
            <div className="md:col-span-2 flex justify-end mt-4">
              <button
                type="submit"
                className="bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold tracking-wider px-7 py-2.5 rounded-sm shadow-md hover:shadow-lg transition-all duration-300 uppercase"
              >
                REGISTER
              </button>
            </div>

          </form>
        </div>
      </section>

      {/* AboutUs */}
      <AboutUs />
    </>
  );
}