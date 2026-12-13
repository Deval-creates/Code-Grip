import React from "react";
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const SocialSidebar = () => {
    const socialLinks = [
        {
            id: 1,
            name: "LinkedIn",
            icon: <FaLinkedinIn />,
            url: "https://linkedin.com",
            bgColor: "bg-[#0077b5]",
        },
        {
            id: 2,
            name: "Facebook",
            icon: <FaFacebookF />,
            url: "https://facebook.com",
            bgColor: "bg-[#1877f2]",
        },
        {
            id: 3,
            name: "X (Twitter)",
            icon: <FaXTwitter />,
            url: "https://x.com",
            bgColor: "bg-[#000000]",
        },
        {
            id: 4,
            name: "Instagram",
            icon: <FaInstagram />,
            url: "https://instagram.com",
            bgColor: "bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888]", 
        },
        {
            id: 5,
            name: "YouTube",
            icon: <FaYoutube />,
            url: "https://youtube.com",
            bgColor: "bg-[#FF0000]",
        },
    ];

    return (
        <div className="hidden fixed right-2 top-1/2 -translate-y-1/2 z-100 lg:flex flex-col gap-3">
            {socialLinks.map((social) => (
                <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={`
                        w-8 h-8 md:w-8 md:h-8 hover:rotate-360 
                        flex items-center justify-center 
                        rounded-full text-white text-lg md:text-xl 
                        shadow-md transition-all duration-300 ease-in-out
                        hover:scale-110 hover:shadow-lg
                        ${social.bgColor}
                    `}
                >
                    {social.icon}
                </a>
            ))}
        </div>
    );
};