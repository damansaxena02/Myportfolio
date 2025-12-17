import React, { useState, useEffect, useRef } from "react";
import { FiExternalLink, FiAward } from "react-icons/fi";
import { motion } from "framer-motion";

const Certifications = ({ id }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const certifications = [
    {
      title: "Introduction to Prompt Engineering with GitHub Copilot",
      issuer: "Microsoft & Simplilearn",
      date: "September 2025",
      url: "https://certificates.simplicdn.net/share/8906007_92947831756888503173.pdf",
      description: "Completed comprehensive course on prompt engineering techniques and GitHub Copilot integration for enhanced development productivity.",
      category: "AI & Development Tools",
    },
    {
      title: "Data Analytics with Generative AI",
      issuer: "Simplilearn",
      date: "September 2025",
      url: "https://certificates.simplicdn.net/share/8907914_92947831756908233901.pdf",
      description: "Mastered data analytics techniques using generative AI tools and methodologies for advanced data processing and insights.",
      category: "Data Science & AI",
    },
    {
      title: "Introduction to Generative AI",
      issuer: "Google Cloud & Simplilearn",
      date: "September 2025",
      url: "https://certificates.simplicdn.net/share/8905632_92947831756884035508.pdf",
      description: "Gained foundational knowledge in generative AI technologies, applications, and best practices in modern software development.",
      category: "AI & Cloud Computing",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="py-16 md:py-20 w-full min-w-full bg-black relative overflow-hidden"
    >
      {/* Full width background */}
      <div className="absolute inset-0 bg-black"></div>

      {/* Animated background elements */}
      <div className="absolute inset-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
        <div
          className="absolute top-1/4 right-8 sm:right-24 w-6 h-6 sm:w-8 sm:h-8 border-2 border-white rounded-full animate-bounce opacity-30"
          style={{ animationDuration: "5s" }}
        ></div>
        <div
          className="absolute top-1/3 left-8 sm:left-16 w-4 h-4 sm:w-6 sm:h-6 border-2 border-gray-50 rounded animate-spin opacity-30"
          style={{ animationDuration: "7s" }}
        ></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-4 h-4 sm:w-5 sm:h-5 border-2 border-gray-50 rotate-45 animate-ping opacity-30"
          style={{ animationDuration: "4s", animationDelay: "1s" }}
        ></div>
      </div>

      {/* Content container */}
      <div className="px-4 max-w-6xl mx-auto relative z-10">
        {/* Title Section */}
        <div
          className={`text-center mb-12 md:mb-16 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          } transition-all duration-700 ease-out`}
        >
          <p className="text-gray-400 text-lg uppercase tracking-wider mb-2">
            PROFESSIONAL ACHIEVEMENTS
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Certifications
          </h2>
          <div className="w-24 h-1 bg-white mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Validated expertise in cutting-edge technologies and methodologies
            through industry-recognized certifications.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`border border-gray-800 rounded-2xl p-6 md:p-8 bg-gray-900/80 backdrop-blur-sm shadow-lg hover:border-gray-700 hover:shadow-lg hover:shadow-white/5 transform hover:-translate-y-2 transition-all duration-300 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${0.2 + index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mb-6 mx-auto">
                <FiAward className="text-2xl text-white" />
              </div>

              {/* Category Badge */}
              <div className="text-center mb-4">
                <span className="text-xs uppercase tracking-wider text-gray-400 bg-gray-800 px-3 py-1 rounded-full">
                  {cert.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4 text-center min-h-[3rem]">
                {cert.title}
              </h3>

              {/* Issuer */}
              <div className="mb-4 text-center">
                <p className="text-gray-300 font-medium">{cert.issuer}</p>
                <p className="text-gray-400 text-sm mt-1">{cert.date}</p>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-6 text-center min-h-[3rem]">
                {cert.description}
              </p>

              {/* View Certificate Button */}
              <div className="text-center">
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gray-800 text-white px-6 py-3 rounded-xl font-medium hover:bg-gray-700 transition-all border border-gray-700 hover:shadow-lg hover:shadow-white/5 group"
                >
                  <span>View Certificate</span>
                  <FiExternalLink className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;

