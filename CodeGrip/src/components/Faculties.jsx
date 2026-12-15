import { AboutUs } from "./AboutUs";

export default function Faculties() {
  // Yahan apni company logos ke path daal dena
  const companies = [
    { name: "Accenture", logo: "/companies/accenture.png" },
    { name: "Capgemini", logo: "/companies/capgemini.png" },
    { name: "Cognizant", logo: "/companies/cognizant.png" },
    { name: "Dell", logo: "/companies/dell.png" },
    { name: "IBM", logo: "/companies/ibm.png" },
    { name: "Infosys", logo: "/companies/infosys.png" },
    { name: "Tech. Mahindra", logo: "/companies/techmahindra.png" },
    { name: "Wipro", logo: "/companies/wipro.png" },
  ];

  return (
    <>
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
            <span className="text-white">OUR FACULTIES</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Our Faculties
          </h1>
        </div>
      </section>

      {/* Text area */}
      <div className="flex flex-col px-4">
        <div className="flex justify-center text-3xl font-bold mt-8 lg:mt-12 lg:text-4x1">
          Faculty
        </div>
        <div className="flex justify-center mt-6 lg:mt-8 text-center text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
          Our experienced faculty are working professionals in senior positions of top-tier companies like...
        </div>
      </div>

      {/* Companies grid (Compact & Responsive) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {companies.map((company, index) => (
            <div
              key={index}
              className="group flex flex-col bg-white rounded-md overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Logo Box */}
              <div className="h-28 sm:h-32 md:h-36 flex items-center justify-center p-4 bg-white overflow-hidden">
                <img
                  src={company.logo}
                  alt={company.name}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 ease-in-out group-hover:scale-110"
                />
              </div>

              {/* Company Name Bar */}
              <div className="bg-[#f5f5f5] px-3 py-2 border-t border-gray-100">
                <p className="text-xs sm:text-sm font-medium text-gray-800 truncate">
                  {company.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Us */}
      <AboutUs />
    </>
  );
}