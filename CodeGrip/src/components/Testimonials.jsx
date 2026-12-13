import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { ReviewCard } from "./ReviewCard";


import "swiper/css";
import "swiper/css/pagination";

export const Testimonials = () => {
    
    const reviewsData = [
        {
            id: 1,
            name: "Varsha Seth",
            location: "New Delhi",
            review: "I have joined Android program it's a good program. Delivered by excellent faculty also learning material is very easy to understand."
        },
        {
            id: 2,
            name: "Aniket Mishra",
            location: "Lucknow, U.P.",
            review: "Excellent faculty and good classroom if you are serious about training for company Interviews do not hesitate to ask for help from the faculty they are available at any point of time."
        },
        {
            id: 3,
            name: "Ujjwal Nigam",
            location: "Lucknow, U.P.",
            review: "Hi I am Ujjwal, I am doing my Asp.Net course, the trainers are very good, the way of teaching is very good, I got more knowledge about that, its very useful for my career growth, they helped me while practicing also, I got hands-on-experience also."
        },
        {
            id: 4,
            name: "Shubham Chauhan",
            location: "Lucknow, U.P.",
            review: "I enrolled myself here for java. And I really enjoyed studying here. It never felt boring to attend the lectures and also I started gaining interest in programming. Overall it's a very good training institute as they also provide you with..."
        },
        {
            id: 5,
            name: "Nisha Singh",
            location: "Lucknow, U.P.",
            review: "Hi, I am Nisha Singh have done Android from CodeGrip. It is very good training center. And faculty and staff is also very good and supportive. I recently got placed in a good company with healthy package. I am very happy."
        }
    ];

    return (
        <section className="py-20 px-4 md:px-8 bg-[#f8fafc]"> {/* Light background */}
            <div className="max-w-7xl mx-auto">
                
                {/* Section Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        What Our Student's Say About Us
                    </h2>
                    {/* Optional underline design */}
                    <div className="w-24 h-1 bg-green-500 mx-auto rounded-full"></div>
                </div>

                {/* Swiper Slider */}
                <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={30}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{
                        delay: 4000, 
                        disableOnInteraction: false, 
                    }}
                    pagination={{ 
                        clickable: true,
                        dynamicBullets: true, 
                    }}
                    breakpoints={{
                        // Tablet
                        768: {
                            slidesPerView: 2,
                            spaceBetween: 30,
                        },
                        // Desktop
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 40,
                        },
                    }}
                    className="pb-16" 
                >
                {[...reviewsData, ...reviewsData].map((review, index) => (
                    <SwiperSlide key={`${review.id}-${index}`} className="h-auto pb-4">
                    <ReviewCard 
                    name={review.name}
                    location={review.location}
                    review={review.review}
                />
                </SwiperSlide>
                ))}

                </Swiper>
            </div>
        </section>
    );
};