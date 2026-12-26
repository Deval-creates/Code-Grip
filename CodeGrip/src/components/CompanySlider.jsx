import React, { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export const CompanySlider = () => {
    const trackRef = useRef(null);
    const [stepWidth, setStepWidth] = useState(0);
    const isTransitioning = useRef(false);

    const companies = [
        { id: 1, name: "CodeGrip", logo: "/cg-55.png" },
        { id: 2, name: "CodeGrip 2", logo: "/cg-55.png" },
        { id: 3, name: "CodeGrip 3", logo: "/cg-55.png" },
        { id: 4, name: "CodeGrip 4", logo: "/cg-55.png" },
        { id: 5, name: "CodeGrip 5", logo: "/cg-55.png" },
        { id: 6, name: "CodeGrip 6", logo: "/cg-55.png" },
        { id: 7, name: "CodeGrip 7", logo: "/cg-55.png" },
        { id: 8, name: "CodeGrip 8", logo: "/cg-55.png" },
    ];

    const CLONE_COUNT = 3;

    // [ ...clones at start | real items | ...clones at end ]
    const extendedCompanies = [
        ...companies.slice(-CLONE_COUNT),
        ...companies,
        ...companies.slice(0, CLONE_COUNT),
    ];

    // Real items start at index CLONE_COUNT
    const [currentIndex, setCurrentIndex] = useState(CLONE_COUNT);

    // stepWidth calculation
    useEffect(() => {
        const updateStep = () => {
            if (trackRef.current && trackRef.current.children.length > 0) {
                const firstCard = trackRef.current.children[0];
                const gap = 24; // gap-6
                setStepWidth(firstCard.getBoundingClientRect().width + gap);
            }
        };
        updateStep();
        window.addEventListener("resize", updateStep);
        return () => window.removeEventListener("resize", updateStep);
    }, []);

    // Set transform directly on DOM to avoid React re-render flicker during silent jumps
    const setTranslate = useCallback((index, animate) => {
        if (!trackRef.current) return;
        trackRef.current.style.transition = animate
            ? "transform 700ms ease-in-out"
            : "none";
        trackRef.current.style.transform = `translateX(-${index * stepWidth}px)`;
    }, [stepWidth]);

    // Sync whenever currentIndex or stepWidth changes
    useEffect(() => {
        setTranslate(currentIndex, true);
    }, [currentIndex, stepWidth, setTranslate]);

    // After transition ends, silently jump to real clone if at boundary
    const handleTransitionEnd = useCallback(() => {
        isTransitioning.current = false;
        const total = companies.length;

        // Went past end clones → jump to real start
        if (currentIndex >= CLONE_COUNT + total) {
            const newIndex = currentIndex - total;
            setCurrentIndex(newIndex);
            // Apply instantly (no animation)
            requestAnimationFrame(() => {
                requestAnimationFrame(() => setTranslate(newIndex, false));
            });
        }
        // Went before start clones → jump to real end
        else if (currentIndex < CLONE_COUNT) {
            const newIndex = currentIndex + total;
            setCurrentIndex(newIndex);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => setTranslate(newIndex, false));
            });
        }
    }, [currentIndex, companies.length, setTranslate]);

    // Auto slide
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => prev + 1);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const handlePrev = () => {
        setCurrentIndex((prev) => prev - 1);
    };

    const handleNext = () => {
        setCurrentIndex((prev) => prev + 1);
    };

    return (
        <section className="py-14 bg-[#f1f2f4]">
            <div className="max-w-7xl mx-auto px-4 md:px-10">

                {/* Slider Row */}
                <div className="flex items-center gap-3 md:gap-5">

                    {/* Left Arrow */}
                    <button
                        onClick={handlePrev}
                        className="text-[#ea580c] hover:scale-125 transition-transform duration-200 text-xl md:text-2xl p-2 shrink-0"
                        aria-label="Previous"
                    >
                        <FaArrowLeft />
                    </button>

                    {/* Viewport */}
                    <div className="overflow-hidden flex-1">
                        <div
                            ref={trackRef}
                            className="flex gap-6"
                            onTransitionEnd={handleTransitionEnd}
                            style={{
                                transform: `translateX(-${currentIndex * stepWidth}px)`,
                                transition: "transform 700ms ease-in-out",
                                willChange: "transform",
                            }}
                        >
                            {extendedCompanies.map((company, idx) => (
                                <div
                                    key={`${company.id}-${idx}`}
                                    className="w-full md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] shrink-0 h-36 md:h-40 bg-white rounded-2xl shadow-[0_4px_20px_-2px_rgba(0,0,0,0.06)] flex items-center justify-center p-6 border border-gray-100"
                                >
                                    <img
                                        src={company.logo}
                                        alt={company.name}
                                        className="max-h-16 md:max-h-20 max-w-[180px] object-contain"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Arrow */}
                    <button
                        onClick={handleNext}
                        className="text-[#ea580c] hover:scale-125 transition-transform duration-200 text-xl md:text-2xl p-2 shrink-0"
                        aria-label="Next"
                    >
                        <FaArrowRight />
                    </button>
                </div>

                {/* More about CodeGrip */}
                <div className="flex justify-center mt-9">
                    <Link
                        to="/about"
                        className="bg-[#ea580c] hover:bg-[#c2410c] text-white font-medium px-8 py-3 rounded-full shadow-md transition-colors duration-300 text-sm md:text-base tracking-wide"
                    >
                        More about CodeGrip
                    </Link>
                </div>
            </div>
        </section>
    );
};
