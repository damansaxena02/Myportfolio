// Using placeholder images - replace with actual project images when available
// For now, using existing assets as placeholders
import grow1 from '../assets/grow1.png';
import grow2 from '../assets/grow2.png';
import grow3 from '../assets/grow3.png';
import grow4 from '../assets/grow4.png';
import grow5 from '../assets/grow5.png';
import grow6 from '../assets/grow6.png';
import Uber from '../assets/Uber.png';
import Uber2 from '../assets/Uber2.png';
import Netflix from '../assets/Netflix.png';
import treading2 from '../assets/treading2.png';
import createrAi from '../assets/createrAi.png';

const projectsData = [
  {
    id: 1,
    title: "Next-Generation AI Creator System",
    category: "AI & MERN STACK",
    description: "AI-driven content generation platform",
    thumbnail: createrAi,
    images: [
      grow1,
      grow2,
      grow3,
      grow4,
      grow5
    ],
    tags: ["ReactJS", "NodeJS", "ExpressJS", "MongoDB", "GeminiAI API"],
    github: "https://github.com/damansaxena02/Next-Generation-AI-Creator-System",
    features: [
      "Built an AI-driven content generation platform using MERN stack and GeminiAI API",
      "Allows users to create dynamic web content from text prompts with real-time previews",
      "Implemented user authentication, prompt history storage in MongoDB, and responsive UI components",
      "Enhancing developer productivity for rapid prototyping",
    ],
    role: "Full Stack Developer",
    fullDescription: "An AI-driven content generation platform using MERN stack and GeminiAI API, allowing users to create dynamic web content from text prompts with real-time previews. Implemented user authentication, prompt history storage in MongoDB, and responsive UI components, enhancing developer productivity for rapid prototyping."
  },
  {
    id: 2,
    title: "Trading Dash App",
    category: "REAL-TIME DASHBOARD",
    description: "Real-time stock trading dashboard",
    thumbnail: treading2,
    images: [
      
    ],
    tags: ["ReactJS", "NodeJS", "MongoDB", "ChartJS", "WebSockets"],
    github: "https://github.com/damansaxena02/trading-dash-app",
    features: [
      "Developed a real-time stock trading dashboard with live data feeds via WebSockets",
      "Interactive charts using ChartJS and portfolio tracking features",
      "Integrated backend APIs for secure transaction simulations and user analytics",
      "Utilizing MongoDB for data persistence and ensuring low-latency updates",
    ],
    role: "Full Stack Developer",
    fullDescription: "A real-time stock trading dashboard with live data feeds via WebSockets, interactive charts using ChartJS, and portfolio tracking features. Integrated backend APIs for secure transaction simulations and user analytics, utilizing MongoDB for data persistence and ensuring low-latency updates."
  },
  {
    id: 3,
    title: "Uber: A Real-Time Ride Booking App",
    category: "REAL-TIME APPLICATION",
    description: "Full-featured ride-sharing application",
    thumbnail: Uber,
    images: [
      Uber2,
      
    ],
    tags: ["ReactJS", "NodeJS", "ExpressJS", "MongoDB", "Socket.io"],
    github: "https://github.com/damansaxena02/uber-A-real-time-ride-booking-app",
    features: [
      "Created a full-featured ride-sharing application mimicking Uber",
      "Real-time location tracking, driver-rider matching, and booking workflows using Socket.io",
      "Engineered scalable backend with Express.js for handling geolocation queries",
      "Payment integrations and user profiles stored in MongoDB, focusing on security and performance",
    ],
    role: "Full Stack Developer",
    fullDescription: "A full-featured ride-sharing application mimicking Uber, with real-time location tracking, driver-rider matching, and booking workflows using Socket.io for live updates. Engineered scalable backend with Express.js for handling geolocation queries, payment integrations, and user profiles stored in MongoDB, focusing on security and performance."
  },
  {
    id: 4,
    title: "Netflix Clone",
    category: "FRONTEND DEVELOPMENT",
    description: "Pixel-perfect Netflix homepage replica",
    thumbnail: Netflix,
    images: [
      Netflix
    ],
    tags: ["ReactJS", "NodeJS", "ExpressJS", "MongoDB", "TMDB API"],
    github: "https://github.com/damansaxena02/netflix-clone",
    features: [
      "Crafted a pixel-perfect Netflix homepage replica using vanilla HTML5 and CSS3",
      "Incorporating dynamic styling for navigation headers, hero banners, and grid-based content cards",
      "Optimized for full responsiveness across devices with CSS media queries and Flexbox/Grid layouts",
      "Ensuring seamless viewing experiences while maintaining lightweight, fast-loading performance",
    ],
    role: "Frontend Developer",
    fullDescription: "A pixel-perfect Netflix homepage replica using vanilla HTML5 and CSS3, incorporating dynamic styling for navigation headers, hero banners, and grid-based content cards to mirror authentic streaming UI aesthetics. Optimized for full responsiveness across devices with CSS media queries and Flexbox/Grid layouts, ensuring seamless viewing experiences while maintaining lightweight, fast-loading performance for educational prototyping."
  },
];

export default projectsData;