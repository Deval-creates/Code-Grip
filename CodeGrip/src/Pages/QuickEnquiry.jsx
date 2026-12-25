import { useEffect } from "react";
import { createPortal } from "react-dom";
import { IoMdClose } from "react-icons/io";

export default function QuickEnquiry({ isOpen, onClose }) {
  // Modal open hone par background scroll lock & ESC key close
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Yahan aap apna API call / form submission logic laga sakte hain
    console.log("Form Submitted");
    onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      {/* Modal Box */}
      <div
        className="relative w-full max-w-md bg-[#f2f3f5] rounded-xl shadow-2xl p-6 max-h-[95vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()} // inside click par close na ho
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-orange-500 hover:text-orange-600 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <IoMdClose size={26} />
        </button>

        {/* Heading */}
        <h2 className="text-center text-lg md:text-xl font-medium text-gray-800 mb-6">
          Request A Call Back
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          {/* Full Name */}
          <input
            type="text"
            placeholder="Full Name"
            required
            className="w-full px-3.5 py-2.5 bg-white border border-orange-300/70 rounded-md text-sm text-gray-800 placeholder-gray-700 focus:outline-none focus:border-orange-500"
          />

          {/* Email ID */}
          <input
            type="email"
            placeholder="Email ID"
            required
            className="w-full px-3.5 py-2.5 bg-white border border-orange-300/70 rounded-md text-sm text-gray-800 placeholder-gray-700 focus:outline-none focus:border-orange-500"
          />

          {/* Mobile number */}
          <input
            type="tel"
            placeholder="Mobile number"
            required
            className="w-full px-3.5 py-2.5 bg-white border border-orange-300/70 rounded-md text-sm text-gray-800 placeholder-gray-700 focus:outline-none focus:border-orange-500"
          />

          {/* Course Applied */}
          <select
            defaultValue="Embedded Systems (Regular)"
            className="w-full px-3.5 py-2.5 bg-white border border-orange-300/70 rounded-md text-sm text-gray-800 focus:outline-none focus:border-orange-500"
          >
            <option value="Embedded Systems (Regular)">
              Embedded Systems (Regular)
            </option>
            <option value="Embedded Systems (Weekend)">
              Embedded Systems (Weekend)
            </option>
            <option value="GenAI & Data Science">GenAI & Data Science</option>
            <option value="AI & Agentic Systems">AI & Agentic Systems</option>
          </select>

          {/* Preferred Location */}
          <select
            defaultValue=""
            required
            className="w-full px-3.5 py-2.5 bg-white border border-orange-300/70 rounded-md text-sm text-gray-800 focus:outline-none focus:border-orange-500"
          >
            <option value="" disabled>
              Select Preferred Location
            </option>
            <option value="Lucknow">Lucknow</option>
            <option value="Noida">Noida</option>
            <option value="Online">Online</option>
          </select>

          {/* Enquiry Textarea */}
          <textarea
            rows={4}
            placeholder="Enquiry"
            className="w-full px-3.5 py-2.5 bg-white border border-orange-300/70 rounded-md text-sm text-gray-800 placeholder-gray-700 focus:outline-none focus:border-orange-500 resize-y"
          ></textarea>

          {/* Submit Button */}
          <div className="flex justify-center mt-2">
            <button
              type="submit"
              className="bg-[#f97316] hover:bg-[#ea580c] text-white font-medium text-sm px-8 py-2.5 rounded-md transition-colors cursor-pointer"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}