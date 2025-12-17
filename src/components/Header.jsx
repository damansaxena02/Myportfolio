// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import jplogo from "../assets/jplogo.png";

// const Header = () => {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [activeLink, setActiveLink] = useState("hero");

//   useEffect(() => {
//     const handleScroll = () => {
//       // Update header style based on scroll position
//       if (window.scrollY > 10) {
//         setIsScrolled(true);
//       } else {
//         setIsScrolled(false);
//       }

//       // Update active section based on scroll position
//       const sections = [
//         "hero",
//         "about",
//         "skills",
//         "experience",
//         "projects",
//         "contact",
//       ];

//       // Find the current visible section
//       for (const section of sections) {
//         const element = document.getElementById(section);
//         if (element) {
//           const rect = element.getBoundingClientRect();
//           // Adjusted threshold for better detection
//           if (rect.top <= 150 && rect.bottom >= 0) {
//             setActiveLink(section);
//             break;
//           }
//         }
//       }
//     };

//     // Initial check to set active link based on URL hash
//     const hash = window.location.hash;
//     if (hash) {
//       const sectionId = hash.substring(1);
//       if (document.getElementById(sectionId)) {
//         setActiveLink(sectionId);
//       }
//     }

//     window.addEventListener("scroll", handleScroll);
//     // Call once on mount to set initial active state
//     handleScroll();

//     // Clean up event listener
//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   const toggleMobileMenu = () => {
//     setIsMobileMenuOpen(!isMobileMenuOpen);
//   };

//   const handleLinkClick = (linkId) => {
//     setActiveLink(linkId);

//     // Smooth scroll to the section
//     const targetSection = document.getElementById(linkId);
//     if (targetSection) {
//       // Added a small delay for more reliable scrolling
//       setTimeout(() => {
//         window.scrollTo({
//           top: targetSection.offsetTop - 80,
//           behavior: "smooth",
//         });
//       }, 10);
//     } else {
//       console.warn(`Section with ID "${linkId}" not found`);
//     }

//     // Close mobile menu if open
//     if (isMobileMenuOpen) {
//       toggleMobileMenu();
//     }
//   };

//   const navLinks = [
//     { id: "skills", label: "Skills" },
//     { id: "experience", label: "Experience" },
//     { id: "about", label: "About" },
//     { id: "projects", label: "Projects" },
//     { id: "contact", label: "Contact" },
//   ];

//   return (
//     <header
//       className={` top-0 left-0 w-full z-50 transition-all duration-300 fixed ${
//         isScrolled ? "bg-white shadow-md py-3" : "bg-white py-5"
//       }`}
//     >
//       <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
//         <motion.div
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.5 }}
//           className="flex items-center"
//         >
//           <a
//             href="#hero"
//             className="flex items-center"
//             onClick={(e) => {
//               e.preventDefault();
//               handleLinkClick("hero");
//             }}
//           >
//             <img src={jplogo} alt="Logo" className="h-10 w-auto mr-3" />
//             <span className="text-2xl font-bold">Jaimin Patel</span>
//           </a>
//         </motion.div>

//         {/* Desktop Navigation */}
//         <motion.nav
//           className="hidden md:block"
//           initial={{ opacity: 0, y: -10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, delay: 0.2 }}
//         >
//           <ul className="flex space-x-8">
//             {navLinks.map((link) => (
//               <li key={link.id}>
//                 <a
//                   href={`#${link.id}`}
//                   onClick={(e) => {
//                     e.preventDefault();
//                     handleLinkClick(link.id);
//                   }}
//                   className={`relative py-2 transition-colors hover:text-blue-600 ${
//                     activeLink === link.id ? "text-black" : "text-black-900"
//                   }`}
//                 >
//                   {link.label}
//                   <span
//                     className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transform transition-transform duration-300 ${
//                       activeLink === link.id ? "scale-x-100" : "scale-x-0"
//                     } origin-left hover:scale-x-100`}
//                   />
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </motion.nav>

//         {/* Mobile Menu Button */}
//         <div className="block md:hidden">
//           <button
//             onClick={toggleMobileMenu}
//             className="focus:outline-none"
//             aria-label="Toggle menu"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-6 w-6"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d={
//                   isMobileMenuOpen
//                     ? "M6 18L18 6M6 6l12 12"
//                     : "M4 6h16M4 12h16M4 18h16"
//                 }
//               />
//             </svg>
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <motion.div
//           className="block md:hidden bg-white shadow-md"
//           initial={{ opacity: 0, height: 0 }}
//           animate={{ opacity: 1, height: "auto" }}
//           exit={{ opacity: 0, height: 0 }}
//           transition={{ duration: 0.3 }}
//         >
//           <nav className="py-4">
//             <ul className="flex flex-col space-y-4 px-4">
//               {navLinks.map((link) => (
//                 <li key={link.id}>
//                   <a
//                     href={`#${link.id}`}
//                     onClick={(e) => {
//                       e.preventDefault();
//                       handleLinkClick(link.id);
//                     }}
//                     className={`block py-2 relative transition-colors hover:text-gray-600 ${
//                       activeLink === link.id ? "text-black" : "text-gray-500"
//                     }`}
//                   >
//                     {link.label}
//                     <span
//                       className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transform transition-transform duration-300 ${
//                         activeLink === link.id ? "scale-x-100" : "scale-x-0"
//                       } origin-left`}
//                     />
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </nav>
//         </motion.div>
//       )}
//     </header>
//   );
// };

// export default Header;

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Dimg from "../assets/D2img.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      // Update header style based on scroll position
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Update active section based on scroll position
      const sections = [
        "hero",
        "about",
        "skills",
        "experience",
        "projects",
        "certifications",
        "contact",
      ];

      // Find the current visible section
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Adjusted threshold for better detection
          if (rect.top <= 150 && rect.bottom >= 0) {
            setActiveLink(section);
            break;
          }
        }
      }
    };

    // Initial check to set active link based on URL hash
    const hash = window.location.hash;
    if (hash) {
      const sectionId = hash.substring(1);
      if (document.getElementById(sectionId)) {
        setActiveLink(sectionId);
      }
    }

    window.addEventListener("scroll", handleScroll);
    // Call once on mount to set initial active state
    handleScroll();

    // Clean up event listener
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLinkClick = (linkId) => {
    setActiveLink(linkId);

    // Smooth scroll to the section
    const targetSection = document.getElementById(linkId);
    if (targetSection) {
      // Added a small delay for more reliable scrolling
      setTimeout(() => {
        window.scrollTo({
          top: targetSection.offsetTop - 80,
          behavior: "smooth",
        });
      }, 10);
    } else {
      console.warn(`Section with ID "${linkId}" not found`);
    }

    // Close mobile menu if open
    if (isMobileMenuOpen) {
      toggleMobileMenu();
    }
  };

  const navLinks = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header
      className={` top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-black shadow-md py-3" : "bg-black py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center"
        >
          <a
            href="#hero"
            className="flex items-center"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("hero");
            }}
          >
            <img src={Dimg} alt="Logo" className="h-12 w-auto mr-3" />
            <span className="text-2xl font-bold text-white">Devendra Saxena</span>
          </a>
        </motion.div>

        {/* Desktop Navigation */}
        <motion.nav
          className="hidden md:block"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ul className="flex space-x-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`relative py-2 transition-colors hover:text-blue-400 ${
                    activeLink === link.id ? "text-white" : "text-gray-300"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transform transition-transform duration-300 ${
                      activeLink === link.id ? "scale-x-100" : "scale-x-0"
                    } origin-left hover:scale-x-100`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>

        {/* Mobile Menu Button */}
        <div className="block md:hidden">
          <button
            onClick={toggleMobileMenu}
            className="focus:outline-none text-white"
            aria-label="Toggle menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  isMobileMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          className="block md:hidden bg-black shadow-md"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <nav className="py-4">
            <ul className="flex flex-col space-y-4 px-4">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`block py-2 relative transition-colors hover:text-blue-400 ${
                      activeLink === link.id ? "text-white" : "text-gray-300"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transform transition-transform duration-300 ${
                        activeLink === link.id ? "scale-x-100" : "scale-x-0"
                      } origin-left`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
