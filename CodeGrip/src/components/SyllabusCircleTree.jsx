import React, { useEffect, useRef, useState } from "react";

export function SyllabusCircleTree({ title, topics = [] }) {
  const containerRef = useRef(null);
  const mainCircleRef = useRef(null);
  const childRefs = useRef([]);
  const [svgData, setSvgData] = useState({
    width: 0,
    height: 0,
    spineX: 0,
    mainBottomY: 0,
    rows: [],
  });

  useEffect(() => {
    const updateLines = () => {
      if (!containerRef.current || !mainCircleRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const mainRect = mainCircleRef.current.getBoundingClientRect();

      const width = containerRect.width;
      const height = containerRect.height;

      const mainCenterX = mainRect.left - containerRect.left + mainRect.width / 2;
      const mainBottomY = mainRect.bottom - containerRect.top;

      const childItems = [];
      childRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        childItems.push({
          centerX: rect.left - containerRect.left + rect.width / 2,
          topY: rect.top - containerRect.top,
        });
      });

      // Circles ko unke vertical position (row) ke hisaab se group karo
      const rowGroups = [];
      childItems.forEach((item) => {
        const existingRow = rowGroups.find(
          (row) => Math.abs(row.topY - item.topY) < 25
        );
        if (existingRow) {
          existingRow.items.push(item);
        } else {
          rowGroups.push({ topY: item.topY, items: [item] });
        }
      });

      // Har row ke liye bus line aur vertical drops calculate karo
      const rows = rowGroups.map((group) => {
        const xs = group.items.map((i) => i.centerX);
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const busY = group.topY - 28; // Circles se 28px upar horizontal bus line

        return {
          busY,
          lineStartX: Math.min(minX, mainCenterX),
          lineEndX: Math.max(maxX, mainCenterX),
          drops: group.items.map((i) => ({
            x: i.centerX,
            fromY: busY,
            toY: i.topY,
          })),
        };
      });

      setSvgData({
        width,
        height,
        spineX: mainCenterX,
        mainBottomY,
        rows,
      });
    };

    updateLines();
    const observer = new ResizeObserver(() => updateLines());
    if (containerRef.current) observer.observe(containerRef.current);

    window.addEventListener("resize", updateLines);
    const timer = setTimeout(updateLines, 200);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateLines);
      clearTimeout(timer);
    };
  }, [topics]);

  if (!topics.length) return null;

  return (
    <div className="w-full bg-white rounded-xl py-10 px-3 sm:px-6 relative overflow-hidden shadow-sm border border-gray-100">
      <div ref={containerRef} className="relative max-w-6xl mx-auto">
        {/* ================= CIRCUIT BACKGROUND & MAIN CIRCLE ================= */}
        <div className="relative flex justify-center items-center mb-8 sm:mb-10">
          {/* Circuit Board Decorative Lines (Image 2 jaisa) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
            <svg
              className="w-full max-w-[850px] h-[180px] sm:h-[220px] opacity-70"
              viewBox="0 0 850 220"
              fill="none"
            >
              {/* Left Traces */}
              <path d="M50 80 H180 L210 50 H290" stroke="#cbd5e1" strokeWidth="1.5" />
              <path d="M30 110 H160 L190 140 H270" stroke="#cbd5e1" strokeWidth="1.5" />
              <path d="M90 150 H220 L240 170 H310" stroke="#cbd5e1" strokeWidth="1.5" />
              <path d="M120 60 H200 L230 35 H280" stroke="#cbd5e1" strokeWidth="1.5" />
              <circle cx="50" cy="80" r="3.5" fill="#94a3b8" />
              <circle cx="30" cy="110" r="3.5" fill="#94a3b8" />
              <circle cx="90" cy="150" r="3.5" fill="#94a3b8" />
              <circle cx="120" cy="60" r="3.5" fill="#94a3b8" />

              {/* Right Traces */}
              <path d="M800 75 H670 L640 45 H560" stroke="#cbd5e1" strokeWidth="1.5" />
              <path d="M820 115 H690 L660 145 H580" stroke="#cbd5e1" strokeWidth="1.5" />
              <path d="M760 160 H630 L610 180 H540" stroke="#cbd5e1" strokeWidth="1.5" />
              <path d="M730 55 H650 L620 30 H570" stroke="#cbd5e1" strokeWidth="1.5" />
              <circle cx="800" cy="75" r="3.5" fill="#94a3b8" />
              <circle cx="820" cy="115" r="3.5" fill="#94a3b8" />
              <circle cx="760" cy="160" r="3.5" fill="#94a3b8" />
              <circle cx="730" cy="55" r="3.5" fill="#94a3b8" />
            </svg>
          </div>

          {/* Bada Circle (Main Course / Section Name) */}
          <div
            ref={mainCircleRef}
            className="relative z-10 w-40 h-40 sm:w-52 sm:h-52 rounded-full p-[10px] sm:p-[12px] shadow-md"
            style={{
              background:
                "conic-gradient(from 210deg, #f47b20 0deg 140deg, #374151 140deg 215deg, #f47b20 215deg 310deg, #374151 310deg 360deg)",
            }}
          >
            <div className="w-full h-full rounded-full bg-gradient-to-b from-[#f3f4f6] to-[#e5e7eb] flex items-center justify-center p-4 text-center shadow-inner">
              <h3 className="text-sm sm:text-lg md:text-xl font-bold text-gray-800 uppercase tracking-wider leading-snug">
                {title}
              </h3>
            </div>
          </div>
        </div>

        {/* ================= SVG TREE CONNECTOR LINES ================= */}
        <svg
          className="absolute inset-0 pointer-events-none z-0 overflow-visible"
          width={svgData.width}
          height={svgData.height}
        >
          {/* Main Circle se Central Vertical Spine */}
          {svgData.rows.length > 0 && (
            <line
              x1={svgData.spineX}
              y1={svgData.mainBottomY}
              x2={svgData.spineX}
              y2={svgData.rows[svgData.rows.length - 1].busY}
              stroke="#9ca3af"
              strokeWidth="2"
            />
          )}

          {/* Har Row ki Horizontal Bus Line aur Child Drops */}
          {svgData.rows.map((row, rIdx) => (
            <g key={rIdx}>
              {/* Horizontal Line */}
              <line
                x1={row.lineStartX}
                y1={row.busY}
                x2={row.lineEndX}
                y2={row.busY}
                stroke="#9ca3af"
                strokeWidth="2"
              />
              {/* Vertical Drops to Each Circle */}
              {row.drops.map((drop, dIdx) => (
                <line
                  key={dIdx}
                  x1={drop.x}
                  y1={drop.fromY}
                  x2={drop.x}
                  y2={drop.toY}
                  stroke="#9ca3af"
                  strokeWidth="2"
                />
              ))}
            </g>
          ))}
        </svg>

        {/* ================= CHOTE CIRCLES (TOPICS GRID) ================= */}
        <div className="relative z-10 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-y-8 sm:gap-y-10 gap-x-2 sm:gap-x-4 justify-items-center pt-2">
          {topics.map((topic, index) => {
            const name = topic.name || topic;
            // Lamba naam ho toh font thoda chota adjust karne ke liye
            const isLong = name.length > 22;
            return (
              <div
                key={index}
                ref={(el) => (childRefs.current[index] = el)}
                title={name}
                className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full border-[6px] sm:border-[8px] border-[#f47b20] bg-[radial-gradient(circle_at_center,#f8f9fa_0%,#d1d5db_100%)] shadow-md flex items-center justify-center p-2 text-center hover:scale-105 transition-transform duration-200 cursor-default"
              >
                <span
                  className={`font-semibold text-gray-800 leading-tight line-clamp-4 ${
                    isLong
                      ? "text-[9px] sm:text-[11px] md:text-xs"
                      : "text-[10px] sm:text-xs md:text-sm"
                  }`}
                >
                  {name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}