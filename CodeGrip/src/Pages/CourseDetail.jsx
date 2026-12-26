import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { jsPDF } from "jspdf";
import { SyllabusCircleTree } from "../components/SyllabusCircleTree";
import { coursesData } from "../data/coursesData";
import { AboutUs } from "../components/AboutUs";
import QuickEnquiry from "../Pages/QuickEnquiry";
import { CourseModules } from "../components/CourseModules";
const courseBgImages = {
  java: "/Java.jpg",
  dotnet: "/csharp.jpg",
  ".net": "/dotnet.jpg",
  python: "/python.jpg",
  bigdata: "/php.jpg",
  "big-data": "/bigdata.jpg",
  ethicalhacking: "/eth.jpg",
  "ethical-hacking": "/ethical-hacking.jpg",
  angularjs: "/angular.jpg",
  "angular-js": "/angular.jpg",
  php: "/php.jpg",
  phpwithsql: "/php.jpg",
  cpp: "/cpp.jpg",
  candcpp: "/cpp.jpg",
  oracle: "/Java.jpg",
  webdev: "/web-development.jpg",
  webdesigning: "/web.jpg",
  digitalmarketing: "/digital-marketing.jpg",
  seo: "/digital.jpg",
};

export default function CourseDetail() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const { courseId } = useParams();
  const course = coursesData[courseId];

  if (!course) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Course Not Found!</h1>
        <Link to="/it-services" className="text-orange-500 hover:underline">
          Go Back to IT Services
        </Link>
      </div>
    );
  }

  const bgImage =
    course.bgImage ||
    courseBgImages[courseId] ||
    "/python.jpg";

  const eligibility = course.eligibility || "BE / B.Tech / B.C.A. / M.C.A. / M.Tech";
  const duration = course.duration || "4 Weeks";

  // ================= PDF DOWNLOAD HANDLER =================
  const handleDownloadBrochure = () => {
    const doc = new jsPDF({
      orientation: "landscape",
      unit: "pt",
      format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Light background (#f8f9fa)
    doc.setFillColor(248, 249, 250);
    doc.rect(0, 0, pageWidth, pageHeight, "F");

    // Top Course Heading
    const courseName = course.title.replace(" Details", "");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(31, 41, 55);
    doc.text(`${courseName} - Course Brochure`, pageWidth / 2, 42, {
      align: "center",
    });

    const sections = course.sections || [];
    const marginX = 45;
    const gap = 30;
    const topY = 68;
    const cardHeight = pageHeight - topY - 45;

    // Agar 2 sections hain (jaise Core Java & Advance Java) toh side-by-side cards
    const isTwo = sections.length === 2;
    const singleCardWidth = isTwo
      ? (pageWidth - marginX * 2 - gap) / 2
      : Math.min(480, pageWidth - marginX * 2);

    sections.slice(0, 2).forEach((section, idx) => {
      const cardX = isTwo
        ? marginX + idx * (singleCardWidth + gap)
        : (pageWidth - singleCardWidth) / 2;

      // Card Background & Border
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(1);
      doc.roundedRect(cardX, topY, singleCardWidth, cardHeight, 6, 6, "FD");

      // Card Title
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(17, 24, 39);
      doc.text(section.title || "", cardX + 20, topY + 30);

      // Topics List
      const topics = section.topics || [];
      const startListY = topY + 58;
      const availableHeight = cardHeight - 72;
      const rowSpacing = Math.min(
        24,
        availableHeight / Math.max(topics.length, 1)
      );
      const fontSize = rowSpacing < 18 ? 9 : 10.5;

      topics.forEach((topic, tIdx) => {
        const y = startListY + tIdx * rowSpacing;

        // Topic Name
        let topicText = topic.name || String(topic);
        if (topicText.length > 42) {
          topicText = topicText.substring(0, 39) + "...";
        }

        doc.setFont("helvetica", "normal");
        doc.setFontSize(fontSize);
        doc.setTextColor(55, 65, 81);
        doc.text(topicText, cardX + 20, y);

        // Page Number (Right Aligned)
        const pageNum = String(topic.page ?? tIdx + 1);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(fontSize);
        doc.setTextColor(31, 41, 55);
        doc.text(pageNum, cardX + singleCardWidth - 20, y, { align: "right" });

        // Dotted Leader Line between Topic & Page Number
        const nameWidth = doc.getTextWidth(topicText);
        const pageWidthNum = doc.getTextWidth(pageNum);
        const dotStartX = cardX + 20 + nameWidth + 8;
        const dotEndX = cardX + singleCardWidth - 20 - pageWidthNum - 8;

        if (dotEndX > dotStartX) {
          doc.setDrawColor(156, 163, 175);
          doc.setLineWidth(1);
          doc.setLineDashPattern([1, 3], 0);
          doc.line(dotStartX, y - 2, dotEndX, y - 2);
          doc.setLineDashPattern([], 0);
        }
      });
    });

    // Save PDF
    doc.save(`${courseId}-syllabus-brochure.pdf`);
  };

  return (
    <div className="w-full bg-[#f8f9fa] min-h-screen">
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full h-50 md:h-62.5 flex items-center bg-gray-50 overflow-hidden border-b border-gray-200">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-300"
          style={{ backgroundImage: `url('${bgImage}')` }}
        ></div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs md:text-sm font-bold tracking-widest text-white mb-2 uppercase">
            <Link to="/" className="hover:text-gray-900 transition">
              HOME
            </Link>
            <span className="text-[#5cb85c] text-lg leading-none">»</span>
            <span className="text-white">
              {course.title.replace(" Details", "")}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            {course.title}
          </h1>
        </div>
      </section>

      {/* ================= ORANGE HIGHLIGHTS / CTA BAR ================= */}
      <section className="md:sticky md:top-[65px] w-full bg-[#f47b20] text-white z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/30">
            
            {/* 1. Eligibility */}
            <div className="flex items-center gap-3 py-1 lg:pr-6">
              <div className="shrink-0 w-10 h-10 flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-white/85">Eligibility</p>
                <p className="text-sm md:text-base font-semibold">{eligibility}</p>
              </div>
            </div>

            {/* 2. Duration */}
            <div className="flex items-center gap-3 py-4 lg:px-6">
              <div className="shrink-0 w-10 h-10 flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-white/85">Duration</p>
                <p className="text-sm md:text-base font-semibold">{duration}</p>
              </div>
            </div>

            {/* 3. Apply Now */}
            <button
              type="button"
              onClick={() => setIsEnquiryOpen(true)}
              className="flex items-center gap-3 py-4 lg:px-6 hover:bg-black/10 transition w-full text-left cursor-pointer"
            >
              <div className="shrink-0 w-10 h-10 flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6M9 16h4" />
                </svg>
              </div>
              <span className="text-sm md:text-base font-semibold underline underline-offset-4">
                Apply Now
              </span>
            </button>

            {/* 4. Download Brochure (Generates PDF) */}
            <button
              type="button"
              onClick={handleDownloadBrochure}
              className="flex items-center gap-3 py-4 lg:pl-6 hover:bg-black/10 transition w-full text-left cursor-pointer"
            >
              <div className="shrink-0 w-10 h-10 flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 2v6h6M8 13h8M8 17h8" />
                </svg>
              </div>
              <span className="text-sm md:text-base font-semibold underline underline-offset-4">
                Download Brochure
              </span>
            </button>

          </div>
        </div>
      </section>

      {/* ================= SYLLABUS CIRCLE TREE SECTION ================= */}
      <section className="py-12 sm:py-16 px-4 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {course.sections.map((section, index) => (
          <SyllabusCircleTree
            key={index}
            title={section.title}
            topics={section.topics}
          />
        ))}
      </section>
      <CourseModules sections={course.sections} />
      
      {/* ================= ABOUT US COMPONENT ================= */}
      {/* CTA BUTTON SECTION */}
            <section className="pb-20 flex justify-center">
              <button onClick={() => setIsEnquiryOpen(true)} className="bg-[#f97316] hover:bg-[#ea580c] text-white font-medium text-sm md:text-base tracking-wider px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                
                  Apply Now
                
              </button>
            </section>
      <AboutUs />
      {/* Quick Enquiry Modal */}
      <QuickEnquiry
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />
    </div>
  );
}