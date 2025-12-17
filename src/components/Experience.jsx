import React, { useState, useEffect, useRef } from "react";
import {
  FiCalendar,
  FiBriefcase,
  FiChevronRight,
  FiArrowLeft,
  FiExternalLink,
} from "react-icons/fi";

const Experience = ({ id }) => {
  const [activeModal, setActiveModal] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const modalRef = useRef(null);

  const experiences = [
    {
      position: "Full Stack Developer",
      company: "Shivomic Techlabs",
      duration: "December 2024 - Present",
      description: [
        "Developed end-to-end MERN stack applications for client projects, converting UI/UX designs from Figma into dynamic ReactJS components and integrating with secure backend APIs",
        "Designed and implemented RESTful APIs using Node.js and Express.js, handling user authentication with JWT, data validation, and efficient CRUD operations for optimal performance",
        "Collaborated in agile sprints to deliver features like real-time dashboards and user workflows, optimizing code for scalability and reducing load times by 20% through bundling and caching techniques",
      ],
      technologies: ["ReactJS", "Node.js", "Express.js", "MongoDB", "JWT", "RESTful APIs", "Figma"],
      achievements: [
        "Successfully delivered multiple MERN stack applications for client projects",
        "Reduced load times by 20% through code optimization and caching techniques",
        "Implemented secure authentication systems using JWT for multiple applications",
      ],
      isCurrent: true,
    },
  ];

  useEffect(() => {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    // Store the current value of sectionRef in a variable to use in cleanup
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

  const openModal = (index) => {
    setActiveModal(index);
    document.body.style.overflow = "hidden";
    // Add escape key listener
    document.addEventListener("keydown", handleEscapeKey);
  };

  const closeModal = () => {
    setActiveModal(null);
    document.body.style.overflow = "auto";
    // Remove escape key listener
    document.removeEventListener("keydown", handleEscapeKey);
  };

  const handleEscapeKey = (e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  };

  const handleOutsideClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      closeModal();
    }
  };

  // Generate animated background elements
  const renderAnimatedBackground = () => {
    const items = [];
    const numberOfElements = 15;

    for (let i = 0; i < numberOfElements; i++) {
      items.push(
        <div
          key={i}
          className={`absolute rounded-full opacity-[0.03] md:opacity-[0.05] bg-gradient-radial from-gray-700/30 to-transparent transform scale-0 ${
            isVisible ? "scale-100" : ""
          }`}
          style={{
            width: `${Math.random() * 80 + 40}px`,
            height: `${Math.random() * 80 + 40}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            transition: `transform 1s ease-out ${Math.random() * 1}s`,
            animation: `float ${
              Math.random() * 30 + 20
            }s infinite ease-in-out ${Math.random() * 5}s`,
          }}
        />
      );
    }

    return items;
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      className="py-16 md:py-20 w-full min-w-full bg-black relative overflow-hidden"
    >
      {/* Full width background */}
      <div className="absolute inset-0 bg-black"></div>

      {/* Content container */}
      <div className="px-4 max-w-6xl mx-auto relative z-10">
        {/* Title Section */}
        <div
          className={`text-center mb-12 md:mb-16 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          } transition-all duration-700 ease-out`}
        >
          <p className="text-gray-400 text-lg uppercase tracking-wider mb-2">
            PROFESSIONAL JOURNEY
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Experience
          </h2>
          <div className="w-24 h-1 bg-white mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            A chronicle of my professional journey, highlighting key roles and
            achievements throughout my career.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`border border-gray-800 rounded-2xl p-6 md:p-8 bg-gray-900/80 backdrop-blur-sm shadow-lg hover:border-gray-700 hover:shadow-lg hover:shadow-white/5 transform hover:-translate-y-2 transition-all duration-300 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="relative mb-6 md:mb-8">
                <h4
                  className={`text-2xl md:text-3xl font-bold text-white mb-3 ${
                    exp.isCurrent ? "pl-5" : ""
                  }`}
                >
                  {exp.isCurrent && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full animate-pulse"></span>
                  )}
                  {exp.position}
                </h4>
                <div className="w-12 h-1 bg-gray-700 mb-3 rounded-full"></div>
              </div>

              <div className="flex items-center mb-4 text-gray-300">
                <FiBriefcase className="mr-2 text-gray-100 flex-shrink-0" />
                <div>
                  {exp.company.includes(" at ") ? (
                    <>
                      <span className="font-medium text-white">
                        {exp.company.split(" at ")[0]}
                      </span>
                      <span className="mx-2 text-gray-500">at</span>
                      <span className="font-medium text-gray-300">
                        {exp.company.split(" at ")[1]}
                      </span>
                    </>
                  ) : (
                    <span className="font-medium text-white">
                      {exp.company}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center text-gray-400 mb-6">
                <FiCalendar className="mr-2 flex-shrink-0" />
                <span>{exp.duration}</span>
              </div>

              <div className="mb-6">
                <h5 className="font-medium mb-3 text-white border-b border-gray-800 pb-2">
                  Technologies
                </h5>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm border border-gray-700 hover:bg-gray-700 hover:text-white transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h5 className="font-medium mb-3 text-white border-b border-gray-800 pb-2">
                  Key Responsibilities
                </h5>
                <ul className="space-y-2 text-start text-gray-400">
                  {exp.description.slice(0, 3).map((item, i) => (
                    <li key={i} className="flex items-start">
                      <FiChevronRight className="mt-1 mr-2  text-gray-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-center mt-8">
                <button
                  onClick={() => openModal(index)}
                  className="bg-gray-800 text-white px-6 md:px-8 py-3 rounded-xl font-medium hover:bg-gray-700 transition-all border border-gray-700 hover:shadow-lg hover:shadow-white/5 group"
                >
                  <span className="flex items-center justify-center">
                    View Details
                    <FiChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline connector for desktop */}
        <div className="hidden md:block absolute left-1/2 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent z-0"></div>
      </div>

      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        {renderAnimatedBackground()}
      </div>

      {/* Modal */}
      {activeModal !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={handleOutsideClick}
        >
          <div
            ref={modalRef}
            className="bg-gray-900 rounded-2xl p-6 md:p-8 max-w-3xl w-full mx-4 relative border border-gray-800 shadow-xl transform transition-all duration-300 ease-out scale-100 opacity-100"
            style={{ maxHeight: "90vh", overflowY: "auto" }}
          >
            {/* Back button in top left */}
            <button
              onClick={closeModal}
              className="absolute top-6 left-6 text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-800  flex items-center justify-center hover:-translate-x-1 transition-transform duration-300"
              aria-label="Back to experiences"
            >
              <FiArrowLeft className="h-6 w-6" />
            </button>

            <div className="mb-6 border-b border-gray-800 pb-4 mt-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-2 text-white">
                {experiences[activeModal].position}
              </h3>
              <div className="flex flex-wrap items-center text-gray-300 gap-y-2">
                <FiBriefcase className="mr-2 text-gray-400" />
                <span className="font-medium">
                  {experiences[activeModal].company}
                </span>
                <span className="mx-2 text-gray-500">•</span>
                <span className="flex items-center">
                  <FiCalendar className="mr-2 text-gray-400" />
                  {experiences[activeModal].duration}
                </span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="font-medium mb-3 text-white border-b border-gray-800 pb-2 flex items-center">
                  <span className="w-1 h-5 bg-white rounded-full mr-2"></span>
                  Key Responsibilities
                </h4>
                <ul className="space-y-3 text-start text-gray-300">
                  {experiences[activeModal].description.map((desc, i) => (
                    <li key={i} className="flex items-start">
                      <FiChevronRight className="mt-1 mr-2 text-gray-500 flex-shrink-0" />
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-medium mb-3 text-white border-b border-gray-800 pb-2 flex items-center">
                  <span className="w-1 h-5 bg-white rounded-full mr-2"></span>
                  Achievements
                </h4>
                <ul className="space-y-3 text-start text-gray-300">
                  {experiences[activeModal].achievements.map(
                    (achievement, i) => (
                      <li key={i} className="flex items-start">
                        <FiChevronRight className="mt-1 mr-2 text-gray-500 flex-shrink-0" />
                        <span>{achievement}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-medium mb-3 text-white border-b border-gray-800 pb-2 flex items-center">
                <span className="w-1 h-5 bg-white rounded-full mr-2"></span>
                Technologies & Tools
              </h4>
              <div className="flex flex-wrap gap-2">
                {experiences[activeModal].technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-gray-800 text-gray-300 px-4 py-2 rounded-xl text-sm border border-gray-700 hover:bg-gray-700 hover:text-white transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Projects Section - Only shown for experiences that have projects */}
            {experiences[activeModal].projects && (
              <div className="mb-6">
                <h4 className="font-medium mb-3 text-white border-b border-gray-800 pb-2 flex items-center">
                  <span className="w-1 h-5 bg-white rounded-full mr-2"></span>
                  Key Projects
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {experiences[activeModal].projects.map((project, i) => (
                    <a
                      key={i}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-800 p-4 rounded-xl border border-gray-700 hover:bg-gray-700 hover:border-gray-600 transition-all group flex flex-col"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium text-white">
                          {project.name}
                        </h5>
                        <FiExternalLink className="text-gray-400 group-hover:text-white transition-colors" />
                      </div>
                      <p className="text-gray-400 text-sm">
                        {project.description}
                      </p>
                      <div className="text-xs text-gray-500 mt-2 truncate">
                        {project.url}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Experience;
