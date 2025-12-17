import React from "react";
import about from "../assets/about.jpg";

const About = ({ id }) => {
  return (
    <section
      id={id}
      className="py-20 bg-black text-white relative overflow-hidden"
    >
      {/* Developer-themed background elements */}
      <div className="absolute inset-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
        {/* Code brackets */}
        <div className="absolute top-10 left-10 text-6xl text-gray-50 font-mono">
          {"{"}
        </div>
        <div className="absolute bottom-10 left-20 text-6xl text-gray-50 font-mono">
          {"}"}
        </div>
        <div className="absolute top-1/4 right-10 text-6xl text-gray-50 font-mono">
          {"<>"}
        </div>
        <div className="absolute bottom-1/4 right-20 text-6xl text-gray-50 font-mono">
          {"</>"}
        </div>

        {/* Floating tech-related elements with animations */}
        <div
          className="absolute top-1/3 left-1/4 text-lg text-gray-50 font-mono opacity-30"
          style={{ animation: "float 8s ease-in-out infinite" }}
        >
          function()
        </div>
        <div
          className="absolute bottom-1/3 right-1/4 text-lg text-gray-50 font-mono opacity-30"
          style={{ animation: "float 7s ease-in-out infinite 1s" }}
        >
          return()
        </div>
        <div
          className="absolute top-2/3 left-1 text-lg text-gray-50 font-mono opacity-30"
          style={{ animation: "float 9s ease-in-out infinite 2s" }}
        >
          const App = ()
        </div>

        {/* Animated dots grid in bottom left */}
        <div className="absolute bottom-10 left-1/2 grid grid-cols-3 gap-4">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-gray-600"
              style={{
                animation: `pulse 3s infinite ${i * 0.3}s`,
                opacity: 0.2,
              }}
            ></div>
          ))}
        </div>

        {/* Rotating gear */}
        <div
          className="absolute top-20 right-1/4 w-20 h-20 border-4 border-dashed border-gray-700 rounded-full opacity-20"
          style={{ animation: "spin 20s linear infinite" }}
        ></div>

        {/* Terminal cursor blinking */}
        <div className="absolute bottom-20 left-20 flex items-center opacity-30">
          <span className="text-gray-500 font-mono text-lg mr-1">$</span>
          <div
            className="h-5 w-3 bg-gray-500"
            style={{ animation: "blink 1s step-end infinite" }}
          ></div>
        </div>
      </div>

      {/* Animation keyframes */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.2;
          }
          50% {
            transform: scale(1.5);
            opacity: 0.5;
          }
        }
        @keyframes blink {
          0%,
          50% {
            opacity: 1;
          }
          51%,
          100% {
            opacity: 0;
          }
        }
      `}</style>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-lg text-gray-400 uppercase tracking-wider mb-2">
            Get To Know More
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold">About Me</h3>
        </div>

        <div className="grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2">
            <img src={about} alt="Devendra Saxena" />
          </div>

          <div className="md:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="bg-gray-900 rounded-3xl p-8 text-center shadow-md border border-gray-800">
                <div className="flex justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-10 w-10 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold mb-2">Experience</h4>
                <p className="text-gray-400">
                  Full Stack Developer
                  <br />
                  since December 2024
                </p>
              </div>

              <div className="bg-gray-900 rounded-3xl p-8 text-center shadow-md border border-gray-800">
                <div className="flex justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-10 w-10 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold mb-2">Education</h4>
                <p className="text-gray-400">
                  BCA in Computer Science
                  <br />
                  Vikram University, Ujjain
                </p>
              </div>
            </div>

            <p className="text-gray-300 text-lg mb-10 leading-relaxed text-start">
              Full Stack Developer with 1+ year of hands-on experience building scalable MERN applications, robust backend services, and intuitive user interfaces. Proficient in JavaScript, ReactJS, NodeJS, Express, and MongoDB, with a focus on agile development, API integration, and performance optimization. Passionate about delivering efficient solutions, collaborating in team environments, and creating responsive web experiences that drive user engagement. Certified in Generative AI and Prompt Engineering, leveraging cutting-edge tools to innovate in software development practices.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                ReactJS
              </span>
              <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                Node.js
              </span>
              <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                Express.js
              </span>
              <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                MongoDB
              </span>
              <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                JavaScript
              </span>
              <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                TypeScript
              </span>
              <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                Tailwind CSS
              </span>
              <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                MySQL
              </span>
              <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                Redux
              </span>
            </div>

            <a
              href="#contact"
              className="bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-200 transition-colors inline-block"
            >
              Let's Talk
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
