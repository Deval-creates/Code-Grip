import {AboutUs} from "../components/AboutUs"
const CheckIcon = () => (
    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-orange-500 text-white text-xs flex-shrink-0 mt-0.5">
        ✓
    </span>
);

const eligibilityData = [
    {
        title: "Embedded Systems",
        criteria: [
            "BE/B.Tech in ECE/EEE/EIE/Electronics/CSE/IT/",
            "MSc (Electronics/Instrumentation,Electronics)",
            "ME/M.Tech in Electronics/CSE/IT/Mechatronics",
        ],
    },
    {
        title: "Data Science with Generative AI & Agentic Systems",
        criteria: [
            "2nd, 3rd and final-year engineering students",
            "Fresh graduates",
            "Anyone passionate about building a career in Artificial Intelligence",
            "No prior AI experience needed: the course begins with Python fundamentals",
        ],
    },
    {
        title: "Generative AI & Agentic Systems (4 months)",
        criteria: [
            "Python programming and basic data analysis with NumPy and Pandas",
            "Logical thinking and willingness to learn are essential",
        ],
    },
];

const scholarshipData = [
    { admissionTest: ">80%", degreeScore: ">60%", feeWaiver: "50%" },
    { admissionTest: ">70% to 79.9%", degreeScore: ">60%", feeWaiver: "25%" },
    { admissionTest: "50% to 69.9%", degreeScore: ">70% / GATE Score", feeWaiver: "10%" },
];

const feeData = [
    {
        title: "Embedded Systems",
        fees: [
            "Hyderabad: Rs. 61500/-",
            "Bangalore: Rs. 69660/-",
            "Chennai: Rs. 61500/-",
            "Online: Rs. 61500/-",
        ],
    },
    {
        title: "Data Science with Generative AI & Agentic Systems",
        fees: [
            "Hyderabad: Rs. 53100/-",
            "Online: Rs. 4301/-",
        ],
    },
];

const classroomSchedule = [
    { course: "Embedded Systems", location: "Hyderabad", date: "12/02/2027", startTime: "07:30 AM" },
    { course: "Embedded Systems", location: "Bangalore", date: "29/01/2027", startTime: "04:00 PM" },
    { course: "Data Science with Generative AI & Agentic Systems", location: "Hyderabad", date: "22/02/2027", startTime: "06:30 PM" },
    { course: "Data Science with Generative AI & Agentic Systems", location: "Online", date: "22/02/2027", startTime: "06:30 PM" },
    { course: "Python for Data Science & AI/ML", location: "Hyderabad", date: "22/02/2027", startTime: "06:30 PM" },
    { course: "Generative AI & Agentic Systems", location: "Hyderabad", date: "17/02/2027", startTime: "12:00 Noon" },
];

const onlineSchedule = [
    { course: "Python for Data Science & AI/ML", mode: "Online", date: "22/02/2027", startTime: "06:30 PM", enrollLabel: "Enroll Now" },
    { course: "Generative AI & Agentic Systems", mode: "Online", date: "17/02/2027", startTime: "12:00 Noon", enrollLabel: "Register" },
];

const syllabusData = [
    {
        title: "Embedded Systems",
        topics: [
            "Basics of C Programming (Without Data Structures)",
            "Microprocessor 8085 / 8086 (Architecture, Assembly language and Interfacing)",
            "Digital Electronics",
            "General Aptitude",
            "Online Test with 75 MCQs - Duration 90 min",
        ],
    },
    {
        title: "Data Science with Generative AI & Agentic Systems",
        topics: [
            "Basics of Python",
            "General Aptitude",
            "Online Test with 75 MCQs - Duration 90 min",
        ],
    },
    {
        title: "Generative AI & Agentic Systems (4 months)",
        topics: [
            "Basics of Python",
            "General Aptitude",
            "Online Test with 75 MCQs - Duration 90 min",
        ],
    },
];

export default function Admission() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative w-full h-62.5 md:h-75 flex items-center overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-300"
                    style={{ backgroundImage: "url('/world.jpg')" }}
                ></div>

                {/* Hero Content */}
                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2 text-xs md:text-sm font-bold tracking-widest text-white mb-3 uppercase">
                        <span>HOME</span>
                        <span className="text-[#5cb85c] text-lg leading-none">»</span>
                        <span className="text-white">ADMISSIONS</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
                        Admissions
                    </h1>
                </div>
            </section>

            {/* Mode of Admission Section */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                {/* Orange Heading Bar */}
                <div className="bg-orange-500 px-4 py-2 mb-5 inline-block w-full">
                    <h2 className="text-white font-bold text-base md:text-lg tracking-wide uppercase">
                        MODE OF ADMISSION
                    </h2>
                </div>

                {/* Intro Paragraph */}
                <p className="text-sm md:text-base mb-5 leading-relaxed">
                    The Admission into <strong>VECTOR INDIA</strong> long term{" "}
                    <strong>Embedded Systems</strong> &amp; <strong>Data Science with Generative AI &amp; Agentic Systems</strong>{" "}
                    courses is based on our{" "}
                    <strong>VECTOR INDIA ONLINE SCHOLARSHIP TEST</strong> which provides transparent and prompt admission process.
                </p>

                {/* Bullet Points */}
                <ul className="flex flex-col gap-2 mb-6">
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckIcon />
                        <span>No fees for taking the scholarship test</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckIcon />
                        <span>
                            <a href="#" className="text-orange-500 hover:underline font-medium">Click here</a>
                            {" "}to register for our online scholarship test.
                        </span>
                    </li>
                </ul>

                {/* Test Syllabus Heading */}
                <h3 className="text-gray-900 font-bold text-lg mb-5">Test Syllabus</h3>

                {/* Syllabus Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                    {syllabusData.map((course, index) => (
                        <div
                            key={index}
                            className="border border-gray-200 rounded-sm p-5 hover:shadow-md transition-shadow duration-200"
                        >
                            {/* Course Title */}
                            <h4 className="text-orange-500 font-semibold text-sm md:text-base mb-4">
                                {course.title}
                            </h4>

                            {/* Topics List */}
                            <ul className="flex flex-col gap-2">
                                {course.topics.map((topic, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                        <CheckIcon />
                                        <span>{topic}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Note */}
                <p className="text-sm text-gray-600 border-t border-gray-200 pt-4">
                    <span className="font-bold text-gray-800">Note:</span>{" "}
                    Working professionals with relevant experience are eligible for direct admission.
                </p>

            </section>

            {/* Eligibility Criteria Section */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">

                {/* Orange Heading Bar */}
                <div className="bg-orange-500 px-4 py-2 mb-5 w-full">
                    <h2 className="text-white font-bold text-base md:text-lg tracking-wide">
                        Eligibility Criteria
                    </h2>
                </div>

                {/* Eligibility Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                    {eligibilityData.map((course, index) => (
                        <div
                            key={index}
                            className="border border-gray-200 rounded-sm p-5 hover:shadow-md transition-shadow duration-200"
                        >
                            <h4 className="text-orange-500 font-semibold text-sm md:text-base mb-4">
                                {course.title}
                            </h4>
                            <ul className="flex flex-col gap-2">
                                {course.criteria.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                        <CheckIcon />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

            </section>

            {/* Scholarships Section */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">

                {/* Orange Heading Bar */}
                <div className="bg-orange-500 px-4 py-2 mb-5 w-full">
                    <h2 className="text-white font-bold text-base md:text-lg tracking-wide">
                        Scholarships
                    </h2>
                </div>

                {/* Intro Paragraph */}
                <p className="text-gray-700 text-sm md:text-base mb-5 leading-relaxed">
                    VECTOR India provides equal opportunity to all candidates, to take admission into{" "}
                    <span className="text-orange-500">Embedded Systems</span> and{" "}
                    <span className="text-orange-500">Data Science with Generative AI &amp; Agentic Systems</span>.
                    At the same time, we also believe in rewarding the meritorious students with outstanding{" "}
                    <span className="text-orange-500">academic performance and success</span>.
                </p>

                {/* Scholarship Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm border border-gray-200">
                        <thead>
                            <tr className="bg-gray-100 text-gray-700 font-semibold text-left">
                                <th className="px-4 py-3 border border-gray-200">Admission Test</th>
                                <th className="px-4 py-3 border border-gray-200">Final Degree Score</th>
                                <th className="px-4 py-3 border border-gray-200">Fee Waiver</th>
                            </tr>
                        </thead>
                        <tbody>
                            {scholarshipData.map((row, index) => (
                                <tr key={index} className="text-gray-700 hover:bg-gray-50">
                                    <td className="px-4 py-3 border border-gray-200">{row.admissionTest}</td>
                                    <td className="px-4 py-3 border border-gray-200">{row.degreeScore}</td>
                                    <td className="px-4 py-3 border border-gray-200">{row.feeWaiver}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </section>

            {/* Fee Structure Section */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">

                <div className="bg-orange-500 px-4 py-2 mb-5 w-full">
                    <h2 className="text-white font-bold text-base md:text-lg tracking-wide">
                        Fee Structure
                    </h2>
                </div>

                <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                    Following the fee structure for admission into our Fulltime{" "}
                    <span>Embedded Systems</span> and{" "}
                    <span>Data Science with Generative AI &amp; Agentic Systems</span> Courses.
                </p>

                <p className="text-gray-800 font-semibold text-sm mb-4">
                    Fee Details (<span className="font-normal text-orange-500">* Including 18% GST as Applicable</span>)
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    {feeData.map((course, index) => (
                        <div key={index} className="border border-gray-200 rounded-sm p-5">
                            <h4 className="text-orange-500 font-semibold text-sm mb-4">{course.title}</h4>
                            <ul className="flex flex-col gap-2">
                                {course.fees.map((fee, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm text-orange-500">
                                        <CheckIcon />
                                        <span>{fee}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <ul className="flex flex-col gap-2">
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckIcon />
                        <span>Admission Fee : Rs.11800/- for Admission / Seat Confirmation (Non-Refundable &amp; Non-Transferable)</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckIcon />
                        <span>
                            <a href="#" className="text-orange-500 hover:underline">Download Admission Form</a>{" "}
                            into our Fulltime Embedded Systems and Data Science with Generative AI &amp; Agentic Systems Courses
                        </span>
                    </li>
                </ul>

            </section>

            {/* Classroom Training Schedule Section */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">

                <div className="bg-orange-500 px-4 py-2 mb-5 w-full">
                    <h2 className="text-white font-bold text-base md:text-lg tracking-wide">
                        Classroom Training Schedule
                    </h2>
                </div>

                <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                    Vector India Online Scholarship Test for admission into our Fulltime{" "}
                    <span className="text-orange-500">Embedded Systems</span> and{" "}
                    <span className="text-orange-500">Data Science with Generative AI &amp; Agentic Systems</span> Courses scheduled daily.
                </p>

                <ul className="flex flex-col gap-2 mb-5">
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckIcon />
                        <span><strong>Date of Test:</strong> Online Test credentials will be sent to registered email.</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckIcon />
                        <span><strong>Declaration of Results :</strong> Will be communicated via Mail / Call</span>
                    </li>
                </ul>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm border border-gray-200">
                        <thead>
                            <tr className="bg-orange-500 text-white font-semibold text-left">
                                <th className="px-4 py-3">Course</th>
                                <th className="px-4 py-3">Location</th>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Start Time</th>
                                <th className="px-4 py-3">Register</th>
                            </tr>
                        </thead>
                        <tbody>
                            {classroomSchedule.map((row, index) => (
                                <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-orange-50"}>
                                    <td className="px-4 py-3 text-orange-500 border-b border-gray-100">{row.course}</td>
                                    <td className="px-4 py-3 text-gray-700 border-b border-gray-100">{row.location}</td>
                                    <td className="px-4 py-3 text-gray-700 border-b border-gray-100">{row.date}</td>
                                    <td className="px-4 py-3 text-gray-700 border-b border-gray-100">{row.startTime}</td>
                                    <td className="px-4 py-3 border-b border-gray-100">
                                        <button className="bg-orange-500 hover:bg-orange-600 text-white text-xs px-3 py-1.5 rounded transition-colors hover:cursor-pointer">
                                            Register
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </section>

            {/* Online Training Schedules Section */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">

                <div className="bg-orange-500 px-4 py-2 mb-5 w-full">
                    <h2 className="text-white font-bold text-base md:text-lg tracking-wide">
                        Online Training Schedules
                    </h2>
                </div>

                <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                    Enhance your skills with our online courses — click on "Enroll" for your chosen course or{" "}
                    <a href="/contact" className="text-orange-500 hover:underline">get in touch</a> with us for more details.
                </p>

                <ul className="flex flex-col gap-2 mb-5">
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckIcon />
                        <span><strong>Hyderabad:</strong> 98666 66699</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckIcon />
                        <span><strong>Bangalore:</strong> 87624 56789</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckIcon />
                        <span><strong>Chennai:</strong> 94442 22459</span>
                    </li>
                </ul>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm border border-gray-200">
                        <thead>
                            <tr className="bg-orange-500 text-white font-semibold text-left">
                                <th className="px-4 py-3">Course</th>
                                <th className="px-4 py-3">Mode</th>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Start Time</th>
                                <th className="px-4 py-3">Enroll</th>
                            </tr>
                        </thead>
                        <tbody>
                            {onlineSchedule.map((row, index) => (
                                <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-orange-50"}>
                                    <td className="px-4 py-3 text-orange-500 border-b border-gray-100">{row.course}</td>
                                    <td className="px-4 py-3 text-gray-700 border-b border-gray-100">{row.mode}</td>
                                    <td className="px-4 py-3 text-gray-700 border-b border-gray-100">{row.date}</td>
                                    <td className="px-4 py-3 text-gray-700 border-b border-gray-100">{row.startTime}</td>
                                    <td className="px-4 py-3 border-b border-gray-100">
                                        <button className="bg-orange-500 hover:bg-orange-600 text-white text-xs px-3 py-1.5 rounded transition-colors hover:cursor-pointer">
                                            {row.enrollLabel}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </section>
            <AboutUs/>
        </>
    );
}