import React, { useState, useEffect } from "react";

const Skills = ({ id }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("frontend");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById(id);
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, [id]);

  const frontendSkills = [
    { name: "HTML5", level: "Experienced", percentage: 95 },
    { name: "CSS3", level: "Experienced", percentage: 90 },
    { name: "JavaScript", level: "Experienced", percentage: 85 },
    { name: "ReactJS", level: "Experienced", percentage: 85 },
    { name: "TypeScript", level: "Intermediate", percentage: 70 },
  ];

  const backendSkills = [
    { name: "Node.js", level: "Experienced", percentage: 80 },
    { name: "Express.js", level: "Experienced", percentage: 85 },
    { name: "MongoDB", level: "Experienced", percentage: 80 },
    { name: "MySQL", level: "Intermediate", percentage: 70 },
    { name: "RESTful APIs", level: "Experienced", percentage: 85 },
  ];

  const toolsAndOS = [
    { name: "GitHub", level: "Experienced", percentage: 90 },
    { name: "VSCode", level: "Experienced", percentage: 95 },
    { name: "Figma", level: "Intermediate", percentage: 75 },
    { name: "Jira", level: "Intermediate", percentage: 70 },
    { name: "ChartJS", level: "Intermediate", percentage: 70 },
  ];

  const softSkils = [
    { name: "Team Collaboration", level: "Experienced", percentage: 90 },
    { name: "Problem-Solving", level: "Experienced", percentage: 90 },
    { name: "Agile Development", level: "Experienced", percentage: 85 },
    { name: "API Integration", level: "Experienced", percentage: 85 },
    { name: "Performance Optimization", level: "Intermediate", percentage: 80 },
  ];

  const CheckmarkSVG = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" className="fill-white" />
      <path
        d="M8 12l3 3 5-5"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );

  const SkillBar = ({ percentage, name }) => {
    const [currentPercentage, setCurrentPercentage] = useState(0);

    // Fixed the dependency array issue
    useEffect(() => {
      let resetTimer, intermediateTimer, finalTimer;

      // Only animate when section becomes visible
      if (isVisible) {
        // Reset to zero first
        setCurrentPercentage(0);

        // Use a quick timeout to ensure the reset is applied before animation
        resetTimer = setTimeout(() => {
          // Animate to intermediate point
          intermediateTimer = setTimeout(() => {
            // Overshoot a bit first (min of percentage + 10 or 100)
            setCurrentPercentage(Math.min(percentage + 10, 100));

            // Then settle to the actual percentage
            finalTimer = setTimeout(() => {
              setCurrentPercentage(percentage);
            }, 300);
          }, 300);
        }, 100);
      }

      // Clean up all timers
      return () => {
        clearTimeout(resetTimer);
        clearTimeout(intermediateTimer);
        clearTimeout(finalTimer);
      };
    }, [percentage]); // Removed isVisible from the dependency array

    return (
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="text-white font-medium">{name}</span>
          <span className="text-gray-400">{currentPercentage.toFixed(0)}%</span>
        </div>
        <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden relative">
          <div
            className="h-full bg-white rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${currentPercentage}%`,
              transitionDelay: "500ms",
            }}
          ></div>

          {/* Pulse effect overlay */}
          {isVisible && currentPercentage > 0 && (
            <div
              className="absolute top-0 h-full rounded-full"
              style={{
                width: `${currentPercentage}%`,
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
                animation: "skillPulse 2s ease-in-out infinite",
              }}
            ></div>
          )}
        </div>
      </div>
    );
  };

  // Get current skills based on active tab
  const getCurrentSkills = () => {
    switch (activeTab) {
      case "frontend":
        return frontendSkills;
      case "backend":
        return backendSkills;
      case "tools":
        return toolsAndOS;
      case "softskills":
        return softSkils;
      default:
        return frontendSkills;
    }
  };

  // Get current tab title
  const getTabTitle = () => {
    switch (activeTab) {
      case "frontend":
        return "Frontend Technologies";
      case "backend":
        return "Backend Technologies";
      case "tools":
        return "Tools & Operating Systems";
      case "softskills":
        return "Soft Skills";
      default:
        return "Frontend Technologies";
    }
  };

  // Get secondary title
  const getSecondaryTitle = () => {
    switch (activeTab) {
      case "frontend":
        return "Frontend Technologies";
      case "backend":
        return "Backend Technologies";
      case "tools":
        return "Tools & OS";
      case "softskills":
        return "Soft Skills";
      default:
        return "Frontend Technologies";
    }
  };

  const currentSkills = getCurrentSkills();

  return (
    <section
      id={id}
      className="py-2 bg-black text-white relative overflow-hidden"
    >
      {/* Background animated elements similar to about/contact pages */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        {/* Floating elements */}
        <div
          className="absolute top-1/3 right-8 sm:right-24 w-4 h-4 sm:w-6 sm:h-6 border-2 border-gray-500 rounded animate-spin opacity-50 z-10"
          style={{ animationDuration: "7s" }}
        ></div>
        <div
          className="absolute bottom-1/4 left-1/4 w-4 h-4 sm:w-5 sm:h-5 border-2 border-gray-600 rotate-45 animate-ping opacity-50 z-10"
          style={{ animationDuration: "4s", animationDelay: "1s" }}
        ></div>

        {/* Additional elements */}
        <div
          className="absolute top-1/3 right-1/4 w-6 h-6 border-2 border-gray-100 opacity-50 z-20"
          style={{
            animation: "rotate 10s linear infinite",
            clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
          }}
        ></div>
        <div
          className="absolute bottom-1/2 left-4/7 w-10 h-1 bg-gray-700 rounded-full opacity-50 z-20"
          style={{
            animation: "stretch 7s ease-in-out infinite alternate",
          }}
        ></div>

        {/* Developer-specific background elements */}
        <div className="absolute top-10 right-10 text-white-50 opacity-30 font-mono text-xs sm:text-sm md:text-base">
          &lt;div class="skills"&gt;
        </div>
        <div className="absolute bottom-10 right-10 text-gray-50 opacity-30 font-mono text-xs sm:text-sm md:text-base">
          &lt;/div&gt;
        </div>
        <div className="absolute top-1/3 left-10 text-gray-50 opacity-30 font-mono text-xs sm:text-sm md:text-base transform -rotate-90">
          function() {}
        </div>
        <div className="absolute bottom-1/4 right-1/5 text-gray-50 opacity-30 font-mono text-xs sm:text-sm md:text-base">
          const skills = [ ]
        </div>

        {/* Grid patterns */}
        <div className="absolute h-full w-px bg-gray-700 left-1/4 opacity-30"></div>
        <div className="absolute h-full w-px bg-gray-700 left-2/4 opacity-30"></div>
        <div className="absolute h-full w-px bg-gray-700 left-3/4 opacity-30"></div>
        <div className="absolute w-full h-px bg-gray-700 top-1/4 opacity-30"></div>
        <div className="absolute w-full h-px bg-gray-700 top-2/4 opacity-30"></div>
        <div className="absolute w-full h-px bg-gray-700 top-3/4 opacity-30"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 relative z-10">
        <div
          className={`transition-opacity duration-1000 ease-in-out ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="text-center mb-12">
            <p className="text-gray-400 text-lg">Explore My</p>
            <h2 className="text-5xl font-bold mt-2 mb-8 text-white">
              Tech Skills
            </h2>
            <div className="w-16 h-1 bg-white mx-auto mt-2 mb-8 rounded"></div>
          </div>

          {/* Tab Selection with Mobile Optimization */}
          <div className="flex justify-center mb-12 flex-wrap gap-2">
            {/* Original horizontal layout - visible on medium screens and up */}
            <div className="hidden md:inline-flex bg-gray-900 rounded-full p-1">
              <button
                onClick={() => setActiveTab("frontend")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === "frontend"
                    ? "bg-white text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Frontend
              </button>
              <button
                onClick={() => setActiveTab("backend")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === "backend"
                    ? "bg-white text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Backend
              </button>
              <button
                onClick={() => setActiveTab("tools")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === "tools"
                    ? "bg-white text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Tools & OS
              </button>
              <button
                onClick={() => setActiveTab("softskills")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === "softskills"
                    ? "bg-white text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Soft Skills
              </button>
            </div>

            {/* Mobile 2x2 grid layout - only visible on small screens */}
            <div className="w-full md:hidden">
              <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
                <button
                  onClick={() => setActiveTab("frontend")}
                  className={`py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeTab === "frontend"
                      ? "bg-white text-black shadow-md"
                      : "bg-gray-900 text-gray-400 hover:text-white"
                  }`}
                >
                  Frontend
                </button>
                <button
                  onClick={() => setActiveTab("backend")}
                  className={`py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeTab === "backend"
                      ? "bg-white text-black shadow-md"
                      : "bg-gray-900 text-gray-400 hover:text-white"
                  }`}
                >
                  Backend
                </button>
                <button
                  onClick={() => setActiveTab("tools")}
                  className={`py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeTab === "tools"
                      ? "bg-white text-black shadow-md"
                      : "bg-gray-900 text-gray-400 hover:text-white"
                  }`}
                >
                  Tools & OS
                </button>
                <button
                  onClick={() => setActiveTab("softskills")}
                  className={`py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeTab === "softskills"
                      ? "bg-white text-black shadow-md"
                      : "bg-gray-900 text-gray-400 hover:text-white"
                  }`}
                >
                  Soft Skills
                </button>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Development Card */}
            <div
              className={`bg-gray-900 rounded-3xl shadow-lg p-8 transition-all duration-700 ease-in-out transform ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <h3 className="text-2xl font-semibold text-center mb-8 text-white">
                <span className="inline-block relative">
                  {getTabTitle()}
                  {activeTab !== "tools" &&
                    activeTab !== "softskills" &&
                    " Development"}
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-white rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                </span>
              </h3>
              <div className="space-y-6">
                {currentSkills.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    percentage={skill.percentage}
                    name={skill.name}
                  />
                ))}
              </div>
            </div>

            {/* Skills List */}
            <div
              className={`bg-gray-900 rounded-3xl shadow-lg p-8 transition-all duration-700 ease-in-out transform ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <h3 className="text-2xl font-semibold text-center mb-8 text-white">
                {getSecondaryTitle()}
                {activeTab !== "tools" &&
                  activeTab !== "softskills" &&
                  " Technologies"}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {currentSkills.map((skill, index) => (
                  <div
                    key={skill.name}
                    className={`flex items-start gap-3 transition-all duration-500 transform ${
                      isVisible
                        ? "translate-x-0 opacity-100"
                        : "translate-x-10 opacity-0"
                    }`}
                    style={{ transitionDelay: `${300 + index * 100}ms` }}
                  >
                    <CheckmarkSVG />
                    <div>
                      <h4 className="font-medium text-lg text-white text-left">
                        {skill.name}
                      </h4>
                      <p className="text-gray-400 text-left">{skill.level}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom animations CSS */}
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
            width: 10px;
          }
          100% {
            width: 40px;
          }
        }
        @keyframes skillPulse {
          0%,
          100% {
            opacity: 0;
            transform: translateX(-100%);
          }
          50% {
            opacity: 0.5;
            transform: translateX(100%);
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
