import React, { useState } from "react";
import { motion } from "framer-motion";
import projectsData from "./projectsData"; // Adjust path as needed

// SVG Icon Components to replace Lucide React
const ArrowDownIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <polyline points="19 12 12 19 5 12"></polyline>
  </svg>
);

const ChevronLeftIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="15 18 9 12 15 6"></polyline>
  </svg>
);

const ChevronRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const Projects = ({ id }) => {
  // Animation variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  // Modal state for project details
  const [selectedProject, setSelectedProject] = useState(null);

  // State for carousel
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openProjectDetails = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0); // Reset carousel to first image when opening modal
    document.body.style.overflow = "hidden"; // Prevent scrolling when modal is open
  };

  const closeProjectDetails = () => {
    setSelectedProject(null);
    document.body.style.overflow = "auto"; // Re-enable scrolling
  };

  // Carousel navigation functions
  const nextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === selectedProject.images.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === 0 ? selectedProject.images.length - 1 : prevIndex - 1
      );
    }
  };

  return (
    <section id={id} className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-xl font-medium text-gray-300 mb-2">
            Browse My Recent
          </h2>
          <h1 className="text-5xl font-bold text-white">Projects</h1>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              className="bg-gray-900 rounded-3xl shadow-lg overflow-hidden border border-gray-800 hover:border-gray-600 transition-all duration-300"
              variants={itemVariants}
            >
              {/* Image container with fixed aspect ratio */}
              <div className="aspect-square relative overflow-hidden">
                {/* Image container - modified for better responsiveness */}
                <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
                  <img
                    src={project.thumbnail || project.images[0]}
                    alt={project.title}
                    className="w-full h-full object-cover" // Changed to object-cover as base style
                    style={{
                      objectFit: "contain", // This ensures the image maintains its aspect ratio
                      maxHeight: "100%",
                      maxWidth: "100%",
                    }}
                  />
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                <div className="absolute top-4 left-4 right-4 text-white">
                  <div className="text-xs uppercase tracking-wider mb-1 font-medium text-gray-300">
                    {project.category}
                  </div>
                </div>
                <div className="absolute bottom-8 left-4 right-4 text-white">
                  <h3 className="text-2xl font-bold">{project.description}</h3>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-6 text-white">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs px-3 py-1 rounded-full bg-gray-800 text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-transparent border border-gray-600 rounded-full py-3 text-center text-sm font-medium text-white hover:bg-gray-800 transition-colors"
                  >
                    GitHub
                  </a>
                  <button
                    onClick={() => openProjectDetails(project)}
                    className="flex-1 bg-transparent border border-gray-600 rounded-full py-3 text-center text-sm font-medium text-white hover:bg-gray-800 transition-colors"
                  >
                    Project Detail
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="flex justify-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div className="w-10 h-10 animate-bounce text-gray-400">
            <ArrowDownIcon />
          </div>
        </motion.div>
      </div>

      {/* Modal for Project Details with Carousel */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-gray-900 rounded-3xl w-full max-w-6xl max-h-screen overflow-auto"
          >
            <div className="p-6">
              <button
                onClick={closeProjectDetails}
                className="mb-6 flex items-center gap-2 text-gray-300 hover:text-white"
              >
                <span>← Back to Projects</span>
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left side - Project Image Carousel with improved responsive handling */}
                <div className="rounded-3xl overflow-hidden shadow-2xl relative bg-gray-800">
                  {/* Outer container with fixed aspect ratio */}
                  <div className="aspect-square relative">
                    {/* Inner container for centering the image */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-800 p-4">
                      <img
                        src={selectedProject.images[currentImageIndex]}
                        alt={`${selectedProject.title} ${
                          currentImageIndex + 1
                        }`}
                        className="max-w-full max-h-full"
                        style={{
                          objectFit: "contain",
                          width: "auto",
                          height: "auto",
                          maxHeight: "100%",
                          maxWidth: "100%",
                        }}
                      />
                    </div>
                  </div>

                  {/* Carousel navigation buttons */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 p-2 rounded-full text-white"
                    aria-label="Previous image"
                  >
                    <ChevronLeftIcon />
                  </button>

                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 p-2 rounded-full text-white"
                    aria-label="Next image"
                  >
                    <ChevronRightIcon />
                  </button>

                  {/* Image indicators */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                    {selectedProject.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentImageIndex
                            ? "bg-white w-4"
                            : "bg-gray-400"
                        }`}
                        aria-label={`Go to image ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Right side - Project Details */}
                <div className="flex flex-col justify-center">
                  <div className="mb-2">
                    <div className="text-sm uppercase tracking-wider text-gray-400 mb-1">
                      {selectedProject.category}
                    </div>
                    <h1 className="text-4xl font-bold mb-6">
                      {selectedProject.title}
                    </h1>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-xl font-medium mb-2">Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 rounded-full bg-gray-800 text-gray-300 text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-xl font-medium mb-2">My Role</h3>
                    <p className="text-gray-300">
                      {selectedProject.role || "Lead Developer"}
                    </p>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-xl font-medium mb-2">
                      Project Details
                    </h3>
                    <p className="text-gray-300 text-start mb-4">
                      {selectedProject.fullDescription ||
                        selectedProject.description}
                    </p>

                    <ul className="space-y-2">
                      {selectedProject.features &&
                        selectedProject.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <span className="inline-block w-2 h-2 rounded-full bg-white mt-2 mr-2"></span>
                            <span className="text-gray-300">{feature}</span>
                          </li>
                        ))}
                    </ul>
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-full transition-colors"
                    >
                      <span>View on GitHub</span>
                    </a>
                    {selectedProject.liveDemo && (
                      <a
                        href={selectedProject.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-full transition-colors"
                      >
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default Projects;
