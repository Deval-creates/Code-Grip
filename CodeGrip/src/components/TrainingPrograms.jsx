import React, { useState } from "react";
import { Link } from "react-router-dom";
import { jsPDF } from "jspdf";
import {
  FaPython,
  FaDatabase,
  FaCode,
  FaShieldAlt,
  FaAngular,
  FaHtml5,
  FaLaptopCode,
  FaBullhorn,
  FaSearch,
  FaServer,
  FaMicrochip,
  FaChartBar,
} from "react-icons/fa";
import { coursesData } from "../data/coursesData";
import QuickEnquiry from "../Pages/QuickEnquiry";

const programsData = [
  {
    id: "python",
    title: "Python Development",
    description:
      "We teach Python and Advanced Python from scratch to industry level. Cover core concepts, OOPs, data structures, automation, and hands-on real-world projects.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaPython />,
  },
  {
    id: "phpwithsql",
    title: "PHP with SQL",
    description:
      "Learn full-stack backend development with PHP and SQL. Master database design, complex queries, CRUD operations, authentication, and dynamic web application projects.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaDatabase />,
  },
  {
    id: "java",
    title: "Java Development",
    description:
      "Master Core Java and Advanced Java with OOPs, Collections, JDBC, Servlets, and Spring fundamentals through practical coding sessions.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaCode />,
  },
  {
    id: "dotnet",
    title: ".NET / C# Development",
    description:
      "Build robust enterprise applications using C#, ASP.NET, MVC, and SQL Server with hands-on project implementation.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaServer />,
  },
  {
    id: "cpp",
    title: "C & C++ Programming",
    description:
      "Strong foundation in programming logic, data structures, memory management, and object-oriented programming with C and C++.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaMicrochip />,
  },
  {
    id: "bigdata",
    title: "Big Data Analytics",
    description:
      "Learn Hadoop, Spark, Hive, and distributed data processing to handle massive datasets and real-time analytics pipelines.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaChartBar />,
  },
  {
    id: "ethicalhacking",
    title: "Ethical Hacking & Cyber Security",
    description:
      "Understand penetration testing, network security, vulnerability assessment, and ethical hacking tools from industry experts.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaShieldAlt />,
  },
  {
    id: "angularjs",
    title: "AngularJS Development",
    description:
      "Build dynamic single-page applications using Angular components, directives, services, RxJS, and REST API integration.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaAngular />,
  },
  {
    id: "php",
    title: "Core PHP Development",
    description:
      "Learn server-side scripting, form handling, sessions, file systems, and dynamic website building using Core PHP.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaCode />,
  },
  {
    id: "webdev",
    title: "Full Stack Web Development",
    description:
      "End-to-end web development covering HTML, CSS, JavaScript, React, Node.js, APIs, and database integration.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaLaptopCode />,
  },
  {
    id: "webdesigning",
    title: "Web Designing",
    description:
      "Create responsive and modern UI designs using HTML5, CSS3, Bootstrap, Tailwind CSS, and UI/UX principles.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaHtml5 />,
  },
  {
    id: "oracle",
    title: "Oracle Database",
    description:
      "Master SQL, PL/SQL, database administration, stored procedures, triggers, and performance tuning in Oracle.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaDatabase />,
  },
  {
    id: "digitalmarketing",
    title: "Digital Marketing",
    description:
      "Learn SEO, SEM, social media marketing, Google Ads, content strategy, and analytics to grow brands online.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaBullhorn />,
  },
  {
    id: "seo",
    title: "SEO Training",
    description:
      "Master on-page, off-page, and technical SEO with keyword research, Google ranking strategies, and analytics tools.",
    duration: "Duration: 4 Weeks",
    mode: "Course Mode: Offline",
    icon: <FaSearch />,
  },
];

export const TrainingPrograms = () => {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  // ================= PDF DOWNLOAD HANDLER =================
  const handleDownloadBrochure = (courseId, fallbackTitle) => {
    const course = coursesData?.[courseId] || {
      title: fallbackTitle,
      sections: [
        {
          title: "Course Modules",
          topics: [
            { name: "Introduction & Fundamentals", page: 1 },
            { name: "Core Concepts & Practicals", page: 2 },
            { name: "Advanced Topics", page: 3 },
            { name: "Real-time Project Work", page: 4 },
          ],
        },
      ],
    };

    const doc = new jsPDF({
      orientation: "landscape",
      unit: "pt",
      format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    doc.setFillColor(248, 249, 250);
    doc.rect(0, 0, pageWidth, pageHeight, "F");

    const courseName = (course.title || fallbackTitle).replace(" Details", "");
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

    const isTwo = sections.length === 2;
    const singleCardWidth = isTwo
      ? (pageWidth - marginX * 2 - gap) / 2
      : Math.min(480, pageWidth - marginX * 2);

    sections.slice(0, 2).forEach((section, idx) => {
      const cardX = isTwo
        ? marginX + idx * (singleCardWidth + gap)
        : (pageWidth - singleCardWidth) / 2;

      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(1);
      doc.roundedRect(cardX, topY, singleCardWidth, cardHeight, 6, 6, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(17, 24, 39);
      doc.text(section.title || "", cardX + 20, topY + 30);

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

        let topicText = topic.name || String(topic);
        if (topicText.length > 42) {
          topicText = topicText.substring(0, 39) + "...";
        }

        doc.setFont("helvetica", "normal");
        doc.setFontSize(fontSize);
        doc.setTextColor(55, 65, 81);
        doc.text(topicText, cardX + 20, y);

        const pageNum = String(topic.page ?? tIdx + 1);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(fontSize);
        doc.setTextColor(31, 41, 55);
        doc.text(pageNum, cardX + singleCardWidth - 20, y, { align: "right" });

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

    doc.save(`${courseId}-syllabus-brochure.pdf`);
  };

  return (
    <section className="py-16 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-[#3f3f3f] tracking-tight">
            Placement Focused Training Programs
          </h2>
          <p className="text-gray-600 text-sm md:text-base mt-3">
            Explore our Professional courses designed to enhance your technical expertise.
          </p>
        </div>

        {/* All Courses Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {programsData.map((program) => (
            <div
              key={program.id}
              className="group bg-[#f1f2f4] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between relative overflow-hidden border border-gray-200"
            >
              {/* Background Geometric Chevron Design */}
              <div className="absolute top-0 right-0 w-72 h-56 pointer-events-none z-0">
                <svg viewBox="0 0 300 220" className="w-full h-full">
                  <polygon points="300,0 300,210 120,105" fill="#e2e5e9" />
                  <polygon points="140,0 300,0 120,105 0,0" fill="#e7e9ec" />
                </svg>
              </div>

              {/* Main Content */}
              <div className="p-8 md:p-10 relative z-10">
                <div className="flex items-start justify-between gap-4 mb-4">
                  {/* Hover par Orange se Black hone ke liye group-hover:text-black */}
                  <h3 className="text-xl md:text-2xl font-bold text-[#ea580c] group-hover:text-black transition-colors duration-300 tracking-tight">
                    {program.title}
                  </h3>
                  <div className="text-4xl md:text-5xl text-[#ea580c] transition-colors duration-300 shrink-0">
                    {program.icon}
                  </div>
                </div>

                <p className="text-gray-700 text-sm md:text-base leading-relaxed max-w-xl">
                  {program.description}
                </p>

                {/* Thin Divider */}
                <div className="border-t border-gray-300/80 w-48 my-6"></div>

                {/* Duration & Mode */}
                <div className="space-y-1.5 text-[#ea580c] font-semibold text-sm md:text-base">
                  <p>{program.duration}</p>
                  <p>{program.mode}</p>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="grid grid-cols-3 bg-[#262626] text-white text-sm md:text-base font-medium relative z-10 mt-8">
                {/* Apply Now */}
                <button
                  type="button"
                  onClick={() => setIsEnquiryOpen(true)}
                  className="py-3.5 px-2 text-center border-r border-[#ea580c]/60 hover:bg-[#ea580c] transition-colors duration-200 cursor-pointer"
                >
                  Apply Now
                </button>

                {/* Know More */}
                <Link
                  to={`/course/${program.id}`}
                  className="py-3.5 px-2 text-center border-r border-[#ea580c]/60 hover:bg-[#ea580c] transition-colors duration-200"
                >
                  Know More
                </Link>

                {/* Brochure */}
                <button
                  type="button"
                  onClick={() => handleDownloadBrochure(program.id, program.title)}
                  className="py-3.5 px-2 text-center hover:bg-[#ea580c] transition-colors duration-200 cursor-pointer"
                >
                  Brochure
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Enquiry Modal */}
      <QuickEnquiry
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />
    </section>
  );
};