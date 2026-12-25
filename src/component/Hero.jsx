import React from "react";
import { TypeAnimation } from "react-type-animation";
import { motion, useInView } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { FileText } from "lucide-react";
const Hero = ({ setShowResume }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3, once: true });
  const [startTyping, setStartTyping] = useState(false);
  useEffect(() => {
    if (inView) {
      setStartTyping(true);
    } else {
      setStartTyping(false); // optional: reset when out of view
    }
  }, [inView]);
  const buttonVariants = {
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: "easeOut", delay: 0.9 } // slow entrance
    },
    hover: {
      scale: 1.02,
      transition: { duration: 0.2, ease: "easeOut" }
    },
    tap: {
      scale: 0.98,
      transition: { duration: 0.1 }
    }
  };
  const blurText = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  };


  return (
    <div className="mx-4 md:mx-[100px] flex flex-col md:flex-row relative pb-10 md:pb-20" id="home">
      <div className="z-10 w-full mb-10 md:mb-0">
        <motion.p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-[#BDD749] mt-20 md:mt-48"
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {startTyping ? (
            <TypeAnimation
              sequence={["Hello !", 1000]}
              wrapper="span"
              speed={50}
              repeat={0}
              cursor={false}
            />
          ) : (
            <span className="opacity-0">Hello !</span>
          )}
        </motion.p>

        {/* Main H1 Heading */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl text-[#7FB2FF] mt-[20px]"
          variants={blurText}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="text-white">I'M</span> Kailasam N
          <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#7FB2FF] mt-[20px]">
            Software Developer
          </span>
        </motion.h1>

        {/* button */}
        <motion.button
          className="mt-6 group relative inline-flex items-center justify-center gap-2 bg-[#0367FB] text-white py-2.5 px-5 rounded-xl text-sm font-bold overflow-hidden transition-all cursor-pointer"
          variants={buttonVariants}
          initial="initial"
          whileInView="animate"
          whileHover="hover"
          whileTap="tap"
          viewport={{ once: true, amount: 0.3 }}
          onClick={() => {
            setShowResume(true);
            setTimeout(() => {
              const element = document.getElementById('resume');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }, 100);
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          <FileText size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          <span>View Resume</span>
        </motion.button>
      </div>

      {/* Image Container */}
      <div className="relative w-full h-[400px] md:h-auto pointer-events-none">
        <motion.img
          src="/Ellipse 1.png"
          alt="Background Ellipse"
          className="absolute left-1/2 transform -translate-x-1/2 mt-16 w-[90%] max-w-[500px] h-auto md:left-auto md:translate-x-0 md:mt-24 md:ml-[100px] md:w-auto opacity-80"
          fetchPriority="high"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        />

        <motion.img
          src="/heros.png"
          alt="Hero Character"
          className="absolute left-1/2 transform -translate-x-1/2 mt-5 w-[30%] max-w-[500px] h-auto md:left-auto md:translate-x-0 md:mt-[70px] md:ml-[250px] md:w-auto z-10"
          fetchPriority="high"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
        />
      </div>
    </div>


  )
}
export default Hero;