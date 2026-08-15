import React from "react";
import { ArrowRight, FileText, Github, Linkedin, Mail, Send } from "lucide-react";
import { motion } from "motion/react";
import { ResumeData } from "../types";
import avatar from "../assets/images/developer_avatar_1784354405978.jpg";

interface HeroSectionProps {
  data: ResumeData;
  onContactClick: () => void;
  onResumeClick: () => void;
}

export default function HeroSection({ data, onContactClick, onResumeClick }: HeroSectionProps) {
  // Use the generated image path
  const avatarUrl = avatar;

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-[#fafafa] dark:bg-[#0b0f19] transition-colors duration-300"
    >
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 dark:opacity-20 pointer-events-none" />

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-left order-2 lg:order-1">
            {/* Status Badge */}
            <motion.div
              id="status-badge"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/50 dark:border-emerald-800/30 text-xs font-medium text-emerald-800 dark:text-emerald-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for Opportunities & Collaboration
            </motion.div>

            {/* Title / Name */}
            <div className="space-y-2">
              <motion.p
                id="hero-greeting"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-base font-semibold text-emerald-600 dark:text-emerald-400 font-mono tracking-wide"
              >
                Hi, my name is
              </motion.p>
              <motion.h1
                id="hero-name"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white"
              >
                {data.name}
              </motion.h1>
              <motion.h2
                id="hero-role"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-500 dark:text-gray-400"
              >
                {data.title}
              </motion.h2>
            </div>

            {/* Subtext */}
            <motion.p
              id="hero-tagline"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-xl leading-relaxed"
            >
              {data.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              id="hero-ctas"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button
                id="hero-cta-projects"
                onClick={() => {
                  const target = document.querySelector("#projects");
                  if (target) target.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-white font-semibold text-sm shadow-md shadow-emerald-500/20 hover:bg-emerald-600 dark:hover:bg-emerald-400 transition-all cursor-pointer group hover:shadow-emerald-500/30"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-cta-contact"
                onClick={onContactClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-gray-800 text-gray-800 dark:text-white border border-gray-200 dark:border-gray-700 font-semibold text-sm hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 text-gray-400" />
                Get in Touch
              </button>

              <button
                id="hero-cta-resume"
                onClick={onResumeClick}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 font-semibold text-sm hover:bg-gray-200 dark:hover:bg-gray-800 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-gray-400" />
                Resume PDF
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              id="hero-socials"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center gap-4 pt-6"
            >
              <a
                id="hero-social-github"
                href={data.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                id="hero-social-linkedin"
                href={data.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                id="hero-social-email"
                href={`mailto:${data.email}`}
                className="p-2.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                title="Email Me"
              >
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Hero Right Avatar Image */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <motion.div
              id="hero-avatar-container"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-88 md:h-88"
            >
              {/* Outer soft outline rings */}
              <div className="absolute inset-0 rounded-3xl border border-emerald-500/20 dark:border-emerald-500/10 rotate-3 scale-102 pointer-events-none animate-pulse" />
              <div className="absolute inset-0 rounded-3xl border border-blue-500/20 dark:border-blue-500/10 -rotate-3 scale-102 pointer-events-none" />

              {/* Glowing Background Blob */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-emerald-500 to-blue-500 rounded-3xl blur opacity-20 dark:opacity-30 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />

              {/* Main Avatar Card */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xl flex items-center justify-center p-2">
                <img
                  id="hero-avatar-img"
                  src={avatarUrl}
                  alt={data.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>

              {/* Subtle Tech Accents */}
              <div className="absolute bottom-4 -left-6 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 px-3.5 py-2 rounded-xl shadow-md flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs font-mono text-gray-600 dark:text-gray-300">FastAPI & Django</span>
              </div>

              <div className="absolute top-8 -right-6 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 px-3.5 py-2 rounded-xl shadow-md flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <span className="text-xs font-mono text-gray-600 dark:text-gray-300">PyTorch & RAG</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
