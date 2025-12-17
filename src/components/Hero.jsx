import React, { useState, useEffect } from "react";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { motion } from "framer-motion";

const Hero = ({ id }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimated, setIsAnimated] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => setIsAnimated(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 100) {
          clearInterval(interval);
          // Add a slight delay before changing the display
          setTimeout(() => setIsLoaded(true), 500);
          return 100;
        }
        return prevProgress + 2; // Doubled the increment to complete in ~5 seconds
      });
    }, 100); // 100ms * 50 steps = 5 seconds total

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="pt-35 pb-16 sm:pt-28 md:pt-32 lg:pt-40 md:pb-24 lg:pb-32 bg-black overflow-hidden relative"
    >
      {/* Background decorative elements with better responsive positioning */}
      <div className="hidden sm:block">
        <div
          className="absolute top-1/4 left-8 sm:left-16 w-6 h-6 sm:w-8 sm:h-8 border-2 border-white rounded-full animate-bounce opacity-30"
          style={{ animationDuration: "5s" }}
        ></div>
        <div
          className="absolute top-1/3 right-8 sm:right-24 w-4 h-4 sm:w-6 sm:h-6 border-2 border-gray-50 rounded animate-spin opacity-30"
          style={{ animationDuration: "7s" }}
        ></div>
        <div
          className="absolute bottom-1/4 left-1/4 w-4 h-4 sm:w-5 sm:h-5 border-2 border-gray-50 rotate-45 animate-ping opacity-30"
          style={{ animationDuration: "4s", animationDelay: "1s" }}
        ></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center md:text-left order-2 md:order-1"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 text-white">
            Hello, I'm
            {/* Modified this section for better mobile display */}
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl bg-gradient-to-r from-gray-200 to-gray-400 text-transparent bg-clip-text block mt-1">
              Devendra Saxena
            </span>
          </h1>
          <h2 className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-5 sm:mb-6">
            Full Stack Developer
          </h2>
          <div className="flex flex-wrap gap-4 mt-10 mb-10">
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
          </div>
          <div className="mt-5 sm:mt-6 flex justify-start md:justify-start space-x-4">
            <div className="inline-flex flex-wrap justify-center items-center rounded-full border border-gray-300 px-6 py-4 gap-6 max-w-2xl mx-auto">
              <a
                href="https://github.com/damansaxena02"
                className="text-2xl text-white hover:text-blue-600 transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/devendra-saxena-b07262241/"
                className="text-2xl text-white hover:text-blue-600 transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right side: Code editor transitions to Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center order-1 md:order-2 mb-8 md:mb-0"
        >
          <div
            className={`w-full sm:w-5/6 md:w-full lg:w-4/5 transition-all duration-1000 delay-300 transform ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-12 opacity-0"
            }`}
          >
            {/* Container with fixed height to prevent layout shift */}
            <div className="relative h-96 sm:h-96 md:h-96 lg:h-96">
              {/* Code Editor Mockup */}
              <div
                className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 transform ${
                  isLoaded ? "opacity-0 scale-95" : "opacity-100 scale-100"
                } ${isAnimated ? "scale-100" : "scale-95"}`}
              >
                {/* Code Editor mockup */}
                <div className="bg-gray-900 rounded-xl shadow-2xl p-3 sm:p-4 border border-gray-800 h-full">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="flex space-x-1.5 sm:space-x-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="h-3 sm:h-4 w-16 sm:w-24 bg-gray-800 rounded"></div>
                  </div>

                  {/* Code section - responsive text sizes */}
                  <div className="bg-gray-950 rounded-lg p-2 sm:p-3 md:p-4 font-mono text-xs sm:text-sm overflow-x-auto">
                    <div className="flex mb-1.5 sm:mb-2">
                      <span className="text-gray-500 mr-2 sm:mr-4 whitespace-nowrap">
                        01
                      </span>
                      <span className="text-gray-400">class</span>
                      <span className="text-white mx-1 sm:mx-2">Developer</span>
                      <span className="text-gray-400">&#123;</span>
                    </div>
                    <div className="flex mb-1.5 sm:mb-2 ml-4 sm:ml-6">
                      <span className="text-gray-500 mr-2 sm:mr-4 whitespace-nowrap">
                        02
                      </span>
                      <span className="text-gray-400">constructor</span>
                      <span className="text-white">()</span>
                      <span className="text-gray-400 ml-1">&#123;</span>
                    </div>
                    <div className="flex mb-1.5 sm:mb-2 ml-8 sm:ml-12">
                      <span className="text-gray-500 mr-2 sm:mr-4 whitespace-nowrap">
                        03
                      </span>
                      <span className="text-gray-400">this.</span>
                      <span className="text-white">name</span>
                      <span className="text-gray-400 mx-1 sm:mx-2">=</span>
                      <span className="text-gray-300">'Devendra&nbsp;Saxena'</span>
                      <span className="text-gray-400">;</span>
                    </div>
                    <div className="flex mb-1.5 sm:mb-2 ml-8 sm:ml-12 flex-wrap">
                      <span className="text-gray-500 mr-2 sm:mr-4 whitespace-nowrap">
                        04
                      </span>
                      <span className="text-gray-400">this.</span>
                      <span className="text-white">skills</span>
                      <span className="text-gray-400 mx-1 sm:mx-2">=</span>
                      <span className="text-gray-400">&#91;</span>
                      <span className="text-gray-300">'ReactJS'</span>
                      <span className="text-gray-400">,</span>
                      <span className="text-gray-300 ml-1">'Node.js'</span>
                      <span className="text-gray-400">,</span>
                      <span className="text-gray-300 ml-1">'MongoDB'</span>
                      <span className="text-gray-400">&#93;;</span>
                    </div>
                    <div className="flex mb-1.5 sm:mb-2 ml-4 sm:ml-6">
                      <span className="text-gray-500 mr-2 sm:mr-4 whitespace-nowrap">
                        05
                      </span>
                      <span className="text-gray-400">&#125;</span>
                    </div>
                    <div className="flex mb-1.5 sm:mb-2 ml-4 sm:ml-6">
                      <span className="text-gray-500 mr-2 sm:mr-4 whitespace-nowrap">
                        06
                      </span>
                      <span className="text-white">createApp</span>
                      <span className="text-gray-400">()</span>
                      <span className="text-gray-400 ml-1">&#123;</span>
                    </div>
                    <div className="flex mb-1.5 sm:mb-2 ml-8 sm:ml-12 items-center">
                      <span className="text-gray-500 mr-2 sm:mr-4 whitespace-nowrap">
                        07
                      </span>
                      <span className="text-gray-400">return</span>
                      <span className="text-white ml-1 sm:ml-2">
                        scalableSolution
                      </span>
                      <span className="text-gray-400">();</span>
                      <span className="ml-2 w-1.5 sm:w-2 h-3 sm:h-4 bg-gray-400 animate-pulse"></span>
                    </div>
                    <div className="flex mb-1.5 sm:mb-2 ml-4 sm:ml-6">
                      <span className="text-gray-500 mr-2 sm:mr-4 whitespace-nowrap">
                        08
                      </span>
                      <span className="text-gray-400">&#125;</span>
                    </div>
                    <div className="flex">
                      <span className="text-gray-500 mr-2 sm:mr-4 whitespace-nowrap">
                        09
                      </span>
                      <span className="text-gray-400">&#125;</span>
                    </div>
                  </div>

                  {/* Terminal section with dynamic progress bar */}
                  <div className="mt-3 sm:mt-4 bg-black rounded-lg p-2 sm:p-3">
                    <div className="flex items-center text-gray-400 text-xs sm:text-sm">
                      <span className="text-gray-600 mr-2">$</span>
                      <span>npm run build</span>
                    </div>
                    <div className="mt-1.5 sm:mt-2 text-xs">
                      <span className="text-gray-500">Building project...</span>
                      <div className="mt-1 flex items-center">
                        <div className="h-1 bg-gray-800 rounded-full w-full">
                          <div
                            className="h-1 bg-gray-400 rounded-full transition-all duration-100 ease-linear"
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                        <span className="ml-2 text-gray-500">{progress}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-purple-600 rounded-full blur-xl opacity-60 animate-pulse"></div>
                <div className="absolute -top-6 -left-6 w-20 h-20 bg-blue-600 rounded-full blur-xl opacity-60 animate-pulse"></div>
              </div>

              {/* Dashboard mockup */}
              <div
                className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 transform ${
                  isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
                } ${isAnimated ? "scale-100" : "scale-95"}`}
              >
                {/* Dashboard mockup */}
                <div className="bg-gray-900 rounded-xl shadow-2xl p-4 border border-gray-800 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="h-4 w-24 bg-gray-800 rounded"></div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="bg-gray-800 h-24 rounded-lg flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-blue-800/50 flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full bg-blue-300 animate-pulse"></div>{" "}
                      </div>
                    </div>
                    <div className="bg-gray-800 h-24 rounded-lg col-span-2">
                      <div className="p-3 space-y-2">
                        <div className="h-3 bg-gray-600 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-600 rounded"></div>
                        <div className="h-3 bg-gray-600 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                  <div className="h-32 bg-gray-800 rounded-lg mb-4">
                    <div className="h-full flex items-end gap-5 p-4">
                      <div className="w-1/5 h-1/4 bg-blue-500 rounded-t-md"></div>
                      <div className="w-1/5 h-2/4 bg-purple-500 rounded-t-md"></div>
                      <div className="w-1/5 h-3/4 bg-pink-500 rounded-t-md"></div>
                      <div className="w-1/5 h-1/2 bg-yellow-500 rounded-t-md"></div>
                      <div className="w-1/5 h-3/5 bg-green-500 rounded-t-md"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-800 h-16 rounded-lg">
                      <div className="p-3 space-y-2">
                        <div className="h-3 bg-gray-600 rounded w-1/2"></div>
                        <div className="h-3 bg-gray-600 rounded w-3/4"></div>
                      </div>
                    </div>
                    <div className="bg-gray-800 h-16 rounded-lg"></div>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-purple-600 rounded-full blur-xl opacity-60 animate-pulse"></div>
                <div className="absolute -top-6 -left-6 w-20 h-20 bg-blue-600 rounded-full blur-xl opacity-60 animate-pulse"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
