import React from "react";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="w-full py-12 md:py-16 bg-black relative" id="contact">
      {/* Full width background */}
      <div className="absolute inset-0 bg-black"></div>

      {/* Content container */}
      <div className="px-4 max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-gray-400 text-base md:text-lg">Get in Touch</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2 mb-6 md:mb-8 text-white">
            Contact Me
          </h2>
          <div className="inline-flex flex-wrap justify-center items-center rounded-full border border-gray-800 px-4 py-3 md:px-6 md:py-4 gap-4 md:gap-6 max-w-full md:max-w-2xl mx-auto">
            <a
              href="https://github.com/damansaxena02"
              className="text-xl md:text-2xl text-white hover:text-blue-600 transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/devendra-saxena-b07262241/"
              className="text-xl md:text-2xl text-white hover:text-blue-600 transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:damansaxena09@gmail.com"
              className="text-xl md:text-2xl text-white hover:text-blue-600 transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
          <div className="flex justify-center gap-6 mt-8"></div>
        </div>

        {/* Animated UI Elements - visible on all screen sizes */}
        <div className="relative h-16 md:h-20">
          {/* Original elements */}
          <div
            className="absolute top-1/4 left-4 sm:left-8 md:left-16 w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 border-2 border-gray-50 rounded-full animate-bounce opacity-20"
            style={{ animationDuration: "5s" }}
          ></div>
          <div
            className="absolute top-1/3 right-4 sm:right-8 md:right-24 w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6 border-2 border-gray-500 rounded animate-spin opacity-20"
            style={{ animationDuration: "7s" }}
          ></div>
          <div
            className="absolute bottom-1/4 left-1/4 w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 border-2 border-gray-100 rotate-45 animate-ping opacity-20"
            style={{ animationDuration: "4s", animationDelay: "1s" }}
          ></div>

          {/* Additional elements */}
          <div
            className="absolute top-2/3 right-1/3 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 border-2 border-gray-300 rounded-full opacity-30"
            style={{
              animationName: "pulse",
              animationDuration: "3s",
              animationIterationCount: "infinite",
              animationTimingFunction: "ease-in-out",
            }}
          ></div>

          <div
            className="absolute top-1/2 left-1/3 w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 border-2 border-gray-200 opacity-30"
            style={{
              animation: "slideIn 6s infinite alternate",
              transform: "skew(-15deg)",
            }}
          ></div>

          <div
            className="absolute bottom-1/2 right-1/4 w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 border-2 border-gray-400 rounded-full opacity-30"
            style={{
              animation: "float 8s ease-in-out infinite",
            }}
          ></div>

          <div
            className="absolute top-1/4 right-1/2 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 border-2 border-gray-100 opacity-30"
            style={{
              animation: "rotate 10s linear infinite",
              clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
            }}
          ></div>

          <div
            className="absolute bottom-1/3 left-2/3 w-6 h-1 sm:w-8 sm:h-1 md:w-10 md:h-1 bg-gray-700 rounded-full opacity30"
            style={{
              animation: "stretch 7s ease-in-out infinite alternate",
            }}
          ></div>
        </div>

        <div className="flex flex-wrap justify-center space-x-4 sm:space-x-6 md:space-x-8 mt-10 md:mt-16 text-base md:text-lg">
          <a
            href="#about"
            className="text-white hover:text-blue-600 transition-colors"
          >
            About
          </a>
          <a
            href="#experience"
            className="text-white hover:text-blue-600 transition-colors"
          >
            Experience
          </a>
          <a
            href="#skills"
            className="text-white hover:text-blue-600 transition-colors"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="text-white hover:text-blue-600 transition-colors"
          >
            Projects
          </a>
          <a
            href="#certifications"
            className="text-white hover:text-blue-600 transition-colors"
          >
            Certifications
          </a>
        </div>
        <div className="text-center mt-6 md:mt-8 text-gray-500 text-sm md:text-base">
          <p>
            Copyright © {new Date().getFullYear()} Devendra Saxena. All Rights
            Reserved.
          </p>
        </div>
      </div>

      {/* CSS for custom animations */}
      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.2;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.1;
          }
        }

        @keyframes slideIn {
          0% {
            transform: translateX(-10px) skew(-15deg);
          }
          100% {
            transform: translateX(10px) skew(-15deg);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes stretch {
          0% {
            width: 6px;
          }
          100% {
            width: 25px;
          }
        }

        @media (min-width: 768px) {
          @keyframes slideIn {
            0% {
              transform: translateX(-20px) skew(-15deg);
            }
            100% {
              transform: translateX(20px) skew(-15deg);
            }
          }

          @keyframes float {
            0%,
            100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-15px);
            }
          }

          @keyframes stretch {
            0% {
              width: 10px;
            }
            100% {
              width: 40px;
            }
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
