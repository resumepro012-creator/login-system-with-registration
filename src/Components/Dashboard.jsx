import React from "react";
import { motion } from "framer-motion";
import { FaFileAlt, FaRobot, FaChartLine } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-800"
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: 0.2 }}
    >
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-20">
        {/* Left Content */}
        <motion.div
          className="max-w-xl"
          variants={fadeInUp}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* 🟣 Gradient Text Applied Here */}
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 bg-clip-text text-transparent drop-shadow-md">
            Build Smarter Resumes <br /> with AI and ATS Power {" "}
             <span className="text-2xl">🚀</span>
          </h2>

          <p className="text-lg text-gray-600 mb-8">
            Create stunning, job-winning resumes in minutes. Analyze your resume
            with AI to get instant ATS feedback and improvement suggestions.
          </p>

          <motion.button
            onClick={() => navigate("/signup")}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium shadow-md transition"
          >
            Start Building Your Resume
          </motion.button>
        </motion.div>

        {/* Right Image */}
       <motion.img
  src="/images/resumeai.jpg"
  alt="AI Resume Builder"
  className="w-80 md:w-96 mt-10 md:mt-0 rounded-full shadow-lg border-4 border-indigo-200 object-cover"
  initial={{ opacity: 0, x: 100 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  whileHover={{ scale: 1.05 }}
/>
      </section>

      {/* Features Section */}
      <motion.section
        id="features"
        className="py-16 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.3 }}
      >
        <motion.h3
          className="text-3xl font-bold text-center mb-12 text-gray-900"
          variants={fadeInUp}
        >
          Our Key Features
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
          {/* Smart Resume Builder */}
          <motion.div
            className="bg-gradient-to-br from-blue-100 to-indigo-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition-transform"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
          >
            <FaFileAlt className="text-indigo-600 text-4xl mb-4" />
            <h4 className="text-xl font-bold mb-3">Smart Resume Builder</h4>
            <p className="text-gray-700 mb-2">
              Choose professional templates and add your details.
            </p>
            <p className="text-gray-700 mb-2">Download PDF/Word instantly.</p>
            <p className="text-gray-700">ATS-friendly modern designs.</p>
          </motion.div>

          {/* Resume Analyzer */}
          <motion.div
            className="bg-gradient-to-br from-green-100 to-emerald-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition-transform"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
          >
            <FaChartLine className="text-green-600 text-4xl mb-4" />
            <h4 className="text-xl font-bold mb-3">Resume Analyzer (ATS Check)</h4>
            <p className="text-gray-700 mb-2">
              Get ATS (Applicant Tracking System) score.
            </p>
            <p className="text-gray-700 mb-2">
              Check keyword match with job description.
            </p>
            <p className="text-gray-700">Receive suggestions to improve.</p>
          </motion.div>

          {/* AI-Powered Resume Analysis */}
          <motion.div
            className="bg-gradient-to-br from-purple-100 to-pink-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition-transform"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
          >
            <FaRobot className="text-purple-600 text-4xl mb-4" />
            <h4 className="text-xl font-bold mb-3">AI-Powered Resume Analysis</h4>
            <p className="text-gray-700 mb-2">
              AI analyzes your resume and job description.
            </p>
            <p className="text-gray-700 mb-2">
              Provides real-time feedback for job match.
            </p>
            <p className="text-gray-700">Improve your chances with AI insights.</p>
          </motion.div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default HomePage;
