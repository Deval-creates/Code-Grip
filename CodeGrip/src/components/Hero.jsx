import { useState, useEffect } from "react";

export const HeroSlider = () => {
    const slides = [
        {
            id: 1,
            image: "/hero1.png", 
            heading: "World's Best Technical Education Provider",
            subheading: "In Lucknow",
        },
        {
            id: 2,
            image: "/hero2.png", 
            heading: "Get Ready for Summer Training",
            subheading: "And Internships",
        },
        {
            id: 3,
            image: "/hero3.png", 
            heading: "Explore Top Tech Courses",
            subheading: "Java, Python, Web Dev, and more",
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
        }, 6000); 

        return () => clearInterval(timer);
    }, [slides.length]);

    return (
        <div className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden bg-black">
            {/* Images Slider */}
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                   
                    className={`absolute inset-0 transition-opacity duration-1500 ease-in-out ${
                        index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                >
                    {/* Image with Dark Overlay */}
                    <img
                        src={slide.image}
                        alt={slide.heading}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50"></div>

                    {/* Text Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                        
                        <h1 className={`text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 transition-all duration-1000 ease-out ${
                            index === currentIndex ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                        }`}>
                            {slide.heading}
                        </h1>
                        <p className={`text-lg md:text-2xl text-gray-200 mb-8 font-medium transition-all duration-1000 delay-200 ease-out ${
                            index === currentIndex ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                        }`}>
                            {slide.subheading}
                        </p>
                    </div>
                </div>
            ))}

            {/* Navigation Dots (Bottom Center) */}
            <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            index === currentIndex ? "bg-green-500 w-4" : "bg-white/50 hover:bg-white"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    ></button>
                ))}
            </div>
        </div>
    );
};