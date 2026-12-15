import { AboutUs } from "./AboutUs";

export default function Gallery() {
  // Yahan apni 15 gallery images ke path daal dena
  const galleryImages = [
    "/cg-55.png",
    "/cg-55.png",
    "/cg-55.png",
    "/cg-55.png",
    "/cg-55.png",
    "/cg-55.png",
    "/cg-55.png",
    "/cg-55.png",
    "/cg-55.png",
    "/cg-55.png",
    "/cg-55.png",
    "/cg-55.png",
    "/cg-55.png",
    "/cg-55.png",
    "/cg-55.png",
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
            <span className="text-white">GALLERY</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Gallery
          </h1>
        </div>
      </section>

      {/* 5 x 3 Gallery Grid */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-sm bg-gray-100 shadow-sm"
            >
              <img
                src={img}
                alt={`Gallery ${index + 1}`}
                className="w-full h-36 sm:h-40 md:h-44 object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </section>

      {/* About Us */}
      <AboutUs />
    </>
  );
}