import { AboutUs } from "../components/AboutUs"
export default function About(){
    return(
        <>
        <section className="relative w-full h-62.5 md:h-75 flex items-center overflow-hidden">
        {/* Background Image with Opacity */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-300"
          style={{ backgroundImage: "url('/world.jpg')" }}
        ></div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs md:text-sm font-bold tracking-widest text-white mb-3 uppercase">
            <span>HOME</span>
            <span className="text-[#5cb85c] text-lg leading-none">»</span>
            <span className="text-white">ABOUT</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            About
          </h1>
        </div>
      </section>
      {/* Introduction + Achievement Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Main Heading */}
        <h2 className="text-xl md:text-2xl font-bold text-orange-500 mb-5 leading-snug">
          Vector India: Bridging the Gap Between Industry and Aspiring Professionals
        </h2>

        {/* Paragraphs */}
        <div className="flex flex-col gap-5 text-sm text-gray-700 leading-relaxed mb-10 text-justify">
          <p>
            Vector India was established with a vision to inspire enthusiastic freshers by bridging the gap between industry requirements and enhancing their skill sets. We are pioneers in{" "}
            <strong>Embedded Systems</strong> training, with <strong>over 20 years</strong> of unparalleled competency, and now also train students in{" "}
            <strong>Data Science with Generative AI &amp; Agentic Systems</strong>. As India's first ISO 9001:2015 certified institute in Embedded Systems training, we have garnered several awards and accolades for our exceptional contributions.
          </p>
          <p>
            With comprehensive capabilities, unmatched experience, and extensive research, we have emerged as leaders in <strong>Embedded Systems</strong> training, and we bring the same industry focus to{" "}
            <strong>Data Science with Generative AI &amp; Agentic Systems</strong>. We empower companies by sourcing well-trained, industry-ready professionals and support candidates by aligning their skills with industry demands, ensuring they are placed in roles best suited to their expertise.
          </p>
          <p>
            Vector India operates training centers in Hyderabad, Bangalore, and Chennai, offering comprehensive training programs with a well-integrated approach to <strong>Embedded Systems</strong>, and to{" "}
            <strong>Data Science with Generative AI &amp; Agentic Systems</strong> at Hyderabad and online. These programs not only enhance technical knowledge but also boost students' efficiency and confidence in these cutting-edge fields.
          </p>
          <p>
            With over <strong>1,00,000 alumni</strong> and partnerships with <strong>650 corporate and tech organizations</strong>, we have always upheld the values of quality, trust, and camaraderie. We continuously redefine our training programs, delivering greater value to the corporate sector by providing highly proficient workforces in <strong>Embedded Systems</strong> and{" "}
            <strong>Data Science with Generative AI &amp; Agentic Systems</strong>, organizing training for in-house personnel, and offering virtual learning led by subject matter experts.
          </p>
        </div>

        {/* Our Achievement */}
        <h2 className="text-xl md:text-2xl font-bold text-orange-500 mb-5">
          Our Achievement
        </h2>

        <div className="flex flex-col gap-5 text-sm text-gray-700 leading-relaxed text-justify">
          <p>
            Vector India has been named India's Best Training Institute for <strong>Embedded Systems</strong>, a testament to our commitment to maintaining a high-quality curriculum. Our{" "}
            <strong>Data Science with Generative AI &amp; Agentic Systems</strong> program is built the same way, so that students gain authentic, application-oriented project experience and practical skills.
          </p>
          <p>
            Through 100% placement assistance and lateral placements, we boast a commendable and consistently improving placement record. Admission to Vector India's programs in{" "}
            <strong>Embedded Systems</strong> and <strong>Data Science with Generative AI &amp; Agentic Systems</strong> is exclusively based on the Online Scholarship Admission Test.
          </p>
          <p>
            We are on a mission to transform lives, build an empire of skilled professionals, and leave a lasting legacy in the fields of <strong>Embedded Systems</strong> and{" "}
            <strong>Data Science with Generative AI &amp; Agentic Systems</strong>.
          </p>
        </div>

      </section>

      {/* AboutUs component */}
      <AboutUs />
        </>
    )
}