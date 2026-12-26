import React, { useState } from "react";

export function CourseModules({ sections = [] }) {
  // Default Session 1 open rakha hai (index 0), agar sab band chahiye toh null kar dena
  const [openIndex, setOpenIndex] = useState(null);

  // 1. Saare sections ke sirf topic names flatten karo
  const allTopics = [];
  sections.forEach((section) => {
    (section.topics || []).forEach((topic) => {
      allTopics.push(typeof topic === "string" ? topic : topic.name);
    });
  });

  if (allTopics.length === 0) return null;

  // 2. Session distribution logic (Max 5 sessions)
  const totalTopics = allTopics.length;
  const sessionCount = totalTopics <= 5 ? totalTopics : 5;

  const sessions = [];
  const baseSize = Math.floor(totalTopics / sessionCount);
  const extra = totalTopics % sessionCount;

  let currentIndex = 0;
  for (let i = 0; i < sessionCount; i++) {
    const size = baseSize + (i < extra ? 1 : 0);
    sessions.push({
      title: `Session ${i + 1}`,
      topics: allTopics.slice(currentIndex, currentIndex + size),
    });
    currentIndex += size;
  }

  const toggleSession = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="w-full bg-[#f3f4f6] py-12 sm:py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-8">
          Course Modules
        </h2>

        {/* Accordion Container */}
        <div className="max-w-xl mx-auto space-y-3">
          {sessions.map((session, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-sm overflow-hidden shadow-sm border border-gray-200 bg-white"
              >
                {/* Session Header */}
                <button
                  type="button"
                  onClick={() => toggleSession(idx)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors cursor-pointer ${
                    isOpen
                      ? "bg-[#f47b20] text-white"
                      : "bg-white text-gray-800 hover:bg-gray-50"
                  }`}
                >
                  <span className="text-xs sm:text-sm font-semibold">
                    {session.title}
                  </span>

                  {/* Chevron Icon */}
                  {isOpen ? (
                    <span className="w-4 h-4 rounded-full bg-white text-[#f47b20] flex items-center justify-center">
                      <svg
                        className="w-2.5 h-2.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  ) : (
                    <span className="text-[#f47b20]">
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 15l7-7 7 7"
                        />
                      </svg>
                    </span>
                  )}
                </button>

                {/* Session Body (Expanded) */}
                {isOpen && (
                  <div className="bg-[#ececec] px-4 py-4 border-t border-gray-200">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3">
                      {session.topics.map((topicName, tIdx) => (
                        <div key={tIdx} className="text-left">
                          <p className="text-xs sm:text-[13px] font-bold text-gray-800 leading-snug">
                            {topicName}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}