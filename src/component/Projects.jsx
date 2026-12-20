import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ExternalLink, Github, MonitorPlay, BookOpen, Play } from "lucide-react";
import DemoModal from "./DemoModal";
import CaseStudy from "./CaseStudy";
import Skeleton from "./Skeleton";

const Projectslist = [
  {
    id: 1,
    title: "Web Analyzer Speed Genius",
    description:
      "A high-performance web performance analyzer that provides real-time auditing, historical trends, and AI-driven optimization suggestions to boost site speed and SEO metrics.",
    image: "/speed_genius.png",
    btn: "View Project",
    link: "https://github.com/Santhoshkailasam/web-performance",
    type: "website",
    isFeatured: true,
    challenge: "Developing a real-time auditing engine that can analyze large websites in seconds without impacting the user's browser performance.",
    techDescription: "Built with Next.js for SSR, Tailwind for styling, and specialized performance APIs for deep-level auditing.",
    outcome: "Achieved 100/100 Lighthouse scores across the board and helped users improve their site speed by an average of 40%."
  },
  {
    id: 2,
    title: "Spotify clone",
    description:
      "A sleek Spotify clone built with React Native, featuring smooth navigation and an intuitive UI. Ideal for showcasing front-end mobile development skills.",
    image: "/spotify_new.png",
    btn: "View Project",
    link: "https://github.com/Santhoshkailasam/Spotifyclone",
    challenge: "Synchronizing complex audio states across multiple screens while maintaining 60FPS animations and transitions.",
    techDescription: "React Native with Expo, using react-native-reanimated for fluid physics-based animations.",
    outcome: "A fully functional music player with real-time progress tracking, gesture controls, and zero-latency audio switching."
  },
  {
    id: 3,
    title: "Parking App",
    description:
      "Parking App is a user-friendly React Native frontend with a home screen showing nearby spots and a booking system to reserve spaces.",
    image: "/parking_new.png",
    btn: "View Project",
    link: "https://github.com/Santhoshkailasam/Parkingapp",
    challenge: "Implementing a real-time availability tracking system with geofencing to notify users of nearby parking spots.",
    techDescription: "React Native, Google Maps API, and Firebase for real-time data synchronization.",
    outcome: "Successfully reduced parking search time for beta users by 25% through predictive spot identification."
  },
  {
    id: 4,
    title: "Project Management",
    description:
      "A React Native + Node.js + MongoDB based project management app for creating projects, assigning tasks, tracking progress, and managing team workflows.",
    image: "/project_mgmt_new.png",
    btn: "View Project",
    link: "https://github.com/Santhoshkailasam/Project-management.git",
    challenge: "Designing a flexible task hierarchy and notification system that scales with team size without overwhelming users.",
    techDescription: "MERN Stack (MongoDB, Express, React Native, Node.js) with Socket.io for live updates.",
    outcome: "Streamlined team workflows, resulting in a 15% increase in task completion rates during internal testing."
  },
  {
    id: 5,
    title: "90s Mobile App",
    description:
      "A mobile app inspired by a 90s Barbie phone where pressing buttons plays songs.Blending retro nostalgia with fun, interactive sound experiences.",
    image: "/retro_music.png",
    btn: "View Project",
    link: "https://github.com/Santhoshkailasam/90sToyMobile.git",
    challenge: "Creating an authentic retro UI with precise sound mapping and low-latency audio response on mobile devices.",
    techDescription: "React Native, Expo Audio API, and custom SVG-based retro UI components.",
    outcome: "Highly engaging interactive experience with perfect sound-to-button synchronization."
  },
  {
    id: 6,
    title: "Farmer Scheme",
    description:
      "A comprehensive web platform dedicated to helping farmers discover and apply for government schemes and subsidies. Features real-time updates and simplified application processes.",
    image: "/farmer_scheme.png",
    btn: "View Project",
    link: "https://github.com/Santhoshkailasam/Farmer-schemes-web.git",
    type: "website",
    challenge: "Simplifying complex bureaucratic information into a user-friendly format accessible to rural users with limited tech literacy.",
    techDescription: "React, Tailwind CSS, and a custom CMS for managing scheme updates.",
    outcome: "Provided a centralized hub for over 50 government schemes, significantly improving accessibility for local farming communities."
  },
  {
    id: 7,
    title: "Farmer App",
    description:
      "A React Native mobile application for farmers to manage their crops, check weather forecasts, and connect with local markets directly from their smartphones.",
    image: "/farmer_app.png",
    btn: "View Project",
    link: "https://github.com/Santhoshkailasam/Final-year-project.git",
    challenge: "Integrating diverse APIs (Weather, Market Prices) into a cohesive offline-first mobile experience.",
    techDescription: "React Native, Redux for state management, and integration with multiple third-party ag-tech APIs.",
    outcome: "Empowered farmers with real-time market data, leading to better crop pricing decisions."
  },
  {
    id: 8,
    title: "TodoTask",
    description:
      "A high-performance task management web application built with React and Node.js. It features a modern UI with real-time updates, task categorization, and priority tracking.",
    image: "/todotask_preview.png",
    btn: "View Project",
    link: "https://github.com/Santhoshkailasam/sktech-Todo.git",
    type: "website",
    challenge: "Building a highly responsive drag-and-drop interface for task prioritization that stays synced across devices.",
    techDescription: "React, Node.js, and Framer Motion for premium UI interactions.",
    outcome: "A high-performance productivity tool with sub-100ms interaction latency."
  },
  {
    id: 9,
    title: "Offline Chatbot",
    description:
      "A privacy-first mobile chatbot that operates entirely offline. It uses a quantized local large language model to provide intelligent assistance without needing an internet connection.",
    image: "/offline_chatbot.png",
    btn: "View Project",
    link: "https://github.com/Santhoshkailasam/offlinechatbot.git",
    challenge: "Optimizing a large language model to run efficiently on mobile hardware with limited RAM and CPU resources.",
    techDescription: "TensorFlow Lite with 4-bit quantization, running locally on-device for 100% privacy.",
    outcome: "Successful deployment of a smart assistant that requires zero internet and maintains user data locally."
  },
  {
    id: 10,
    title: "Village Connect",
    description:
      "A React Native mobile application designed to empower rural communities with real-time access to essential services, healthcare, and local market data.",
    image: "/village_connect_ui.png",
    btn: "View Project",
    link: "https://github.com/Santhoshkailasam/Village-Connect",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.monakin.Villageconnect",
    challenge: "Optimizing app performance for low-end devices and ensuring reliable offline functionality in remote areas.",
    techDescription: "React Native, Redux, and Firebase for real-time synchronization and offline data persistence.",
    outcome: "Successfully deployed a robust mobile solution that bridges the digital gap for over 500+ rural users."
  },
  {
    id: 11,
    title: "CodePush Console",
    description:
      "A self-hosted OTA (Over-The-Air) update platform for React Native apps. Features a real-time dashboard with live OTA activity stream, release history, remote config, crash analytics, and SHA-256 integrity verification via Netlify Edge.",
    image: "/codepush_preview.png",
    btn: "View Project",
    link: "https://codepushs.netlify.app/",
    liveLink: "https://codepushs.netlify.app/",
    type: "website",
    isFeatured: true,
    challenge: "Building a secure, tamper-proof OTA delivery pipeline with sub-100ms edge latency and SHA-256 integrity checks for production React Native apps.",
    techDescription: "React, Firebase Firestore for real-time sync, Netlify Edge Functions & CDN for bundle delivery, and Web Crypto API for SHA-256 signature verification.",
    outcome: "Achieved 63ms edge latency with active Netlify CDN, supporting live OTA deployments with zero downtime and tamper-proof integrity status."
  },
  {
    id: 12,
    title: "Expense Tracker",
    description:
      "A smart real-time personal finance manager with live Firebase sync. Tracks monthly income, expenses, and balance across categories like Food, Transport, and Salary — with UPI, Card, and Cash filters, transaction reports, and PWA support.",
    image: "/expense_tracker_preview.png",
    btn: "View Project",
    link: "https://skmar.netlify.app/",
    liveLink: "https://skmar.netlify.app/",
    type: "website",
    isFeatured: true,
    challenge: "Designing a real-time financial dashboard that handles multi-category transaction filtering, monthly aggregations, and report generation without page reloads.",
    techDescription: "React, Firebase Firestore for live data, Netlify hosting with PWA support, and custom charting for monthly financial summaries.",
    outcome: "A fully functional personal finance tool tracking ₹19,740 income and ₹7,402 expenses in real-time with 34 transactions and instant report generation."
  },
];


const Projects = () => {
  const [activeMobile, setActiveMobile] = useState(null);
  const [loadedImages, setLoadedImages] = useState({});
  const [activeDemoProject, setActiveDemoProject] = useState(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [demoOpen, setDemoOpen] = useState(false);

  const openDemo = (e, project) => {
    e.stopPropagation();
    setActiveDemoProject(project);
    setDemoOpen(true);
  };
  const closeDemo = () => {
    setDemoOpen(false);
    setTimeout(() => setActiveDemoProject(null), 300);
  };

  const openCaseStudy = (e, project) => {
    e.stopPropagation();
    setActiveCaseStudy(project);
  };

  const containerRef = useRef(null);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  const handleImageLoad = (id) => {
    setLoadedImages(prev => ({ ...prev, [id]: true }));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setActiveMobile(null);
      }
    };

    if (isMobile) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isMobile]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    },
  };

  return (
    <section id="projects" className="pt-4 pb-8 px-4 sm:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6 relative">
          <motion.h2
            className="text-white text-5xl md:text-6xl font-extrabold mb-2 sm:mb-4 tracking-tight"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.1 }}
          >
            Featured <span className="text-[#C4D613]">Projects</span>
          </motion.h2>
          <motion.div
            className="h-1.5 w-24 bg-[#0367FB] mx-auto rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          />
          <p className="text-gray-400 mt-2 sm:mt-6 max-w-2xl mx-auto text-lg">
            A selection of my recent work, spanning mobile apps and full-stack solutions.
          </p>
        </div>

        <motion.div
          ref={containerRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10"
        >
          {Projectslist.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="relative group bg-gray-950 rounded-3xl overflow-hidden border border-white/10 hover:border-[#C4D613]/40 transition-colors duration-300 shadow-2xl"
              onClick={() => {
                if (isMobile) {
                  setActiveMobile(activeMobile === project.id ? null : project.id);
                }
              }}
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden">
                {/* Skeleton Loader Overlay */}
                {!loadedImages[project.id] && (
                  <Skeleton className="absolute inset-0 z-10" />
                )}

                <motion.img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-full object-cover ${loadedImages[project.id] ? "opacity-100 scale-100" : "opacity-0 scale-110"
                    } group-hover:scale-110`}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => handleImageLoad(project.id)}
                />

                {/* Integrated Floating Header (Glassmorphism) */}
                <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-20 bg-gradient-to-b from-black/60 to-transparent">
                  <div className="px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#C4D613] animate-pulse" />
                    <h3 className="text-white font-bold text-sm tracking-wide uppercase">{project.title}</h3>
                  </div>
                  <div className="flex gap-2 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-[#0367FB]/80 shadow-[0_0_8px_#0367FB]" />
                    <div className="w-2 h-2 rounded-full bg-[#C4D613]/80 shadow-[0_0_8px_#C4D613]" />
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />

                {/* Overlay Hint (Bottom) */}
                {!activeMobile && (
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white/70 text-[10px] uppercase font-bold tracking-widest bg-white/5 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/10">
                      Click to explore
                    </span>
                  </div>
                )}
              </div>

              {/* Content Overlay - Revealed on Hover */}
              <motion.div
                className="absolute inset-0 bg-gray-950/96 p-4 sm:p-6 lg:p-8 flex flex-col justify-center sm:justify-end items-start text-left z-30"
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isMobile
                    ? activeMobile === project.id ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                    : { opacity: 0, y: 20 }
                }
                whileHover={!isMobile ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <div className="w-full">
                  <div className="mb-1.5 sm:mb-3">
                    <span className="text-[#C4D613] text-[10px] font-black uppercase tracking-[0.2em]">Featured Project</span>
                    <h3 className="text-white font-black text-lg sm:text-2xl lg:text-3xl mt-0 sm:mt-1 tracking-tight">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-gray-400 mb-3 sm:mb-6 text-[11px] sm:text-xs lg:text-sm leading-relaxed font-medium line-clamp-2 sm:line-clamp-3 lg:line-clamp-4">
                    {project.description}
                  </p>

                  <div className={project.playStoreLink ? "grid grid-cols-2 lg:flex lg:flex-nowrap items-center gap-2" : "flex items-center gap-2 sm:gap-3 flex-wrap"}>
                    {project.liveLink ? (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap bg-[#0367FB] text-white px-3 py-2 lg:px-4 lg:py-2.5 rounded-xl lg:rounded-2xl text-[11px] sm:text-xs lg:text-sm font-bold hover:bg-[#0367FB]/80 transition-all duration-300 shadow-xl shadow-blue-500/20"
                      >
                        <ExternalLink size={15} className="shrink-0" />
                        Live Demo
                      </a>
                    ) : (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap bg-[#0367FB] text-white px-3 py-2 lg:px-4 lg:py-2.5 rounded-xl lg:rounded-2xl text-[11px] sm:text-xs lg:text-sm font-bold hover:bg-[#0367FB]/80 transition-all duration-300 shadow-xl shadow-blue-500/20"
                      >
                        <Github size={15} className="shrink-0" />
                        Source
                      </a>
                    )}
                    {project.playStoreLink && (
                      <a
                        href={project.playStoreLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap bg-emerald-600 text-white px-3 py-2 lg:px-4 lg:py-2.5 rounded-xl lg:rounded-2xl text-[11px] sm:text-xs lg:text-sm font-bold hover:bg-emerald-500 transition-all duration-300 shadow-xl shadow-emerald-500/20"
                      >
                        <Play size={14} className="fill-current shrink-0" />
                        Play Store
                      </a>
                    )}
                    <button
                      onClick={(e) => openDemo(e, project)}
                      className="flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap bg-[#C4D613] text-black px-3 py-2 lg:px-4 lg:py-2.5 rounded-xl lg:rounded-2xl text-[11px] sm:text-xs lg:text-sm font-black hover:bg-[#C4D613]/80 transition-all duration-300 shadow-xl shadow-yellow-400/20 cursor-pointer"
                    >
                      <MonitorPlay size={15} className="shrink-0" />
                      Demo
                    </button>
                    <button
                      onClick={(e) => openCaseStudy(e, project)}
                      className="flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap bg-white/5 border border-white/10 text-white px-3 py-2 lg:px-4 lg:py-2.5 rounded-xl lg:rounded-2xl text-[11px] sm:text-xs lg:text-sm font-bold hover:bg-white/10 transition-all duration-300"
                    >
                      <BookOpen size={15} className="shrink-0" />
                      Case Study
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {demoOpen && activeDemoProject && (
          <DemoModal project={activeDemoProject} onClose={closeDemo} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeCaseStudy && (
          <CaseStudy project={activeCaseStudy} onClose={() => setActiveCaseStudy(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;