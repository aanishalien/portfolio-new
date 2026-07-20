import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import EducationSection from "./components/EducationSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ResumeModal from "./components/ResumeModal";
import { resumeData } from "./data";
import { Download, FileText } from "lucide-react";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);

  // Synchronize Dark Mode Class with state
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const handleOpenResume = () => {
    setIsResumeOpen(true);
  };

  const handleCloseResume = () => {
    setIsResumeOpen(false);
  };

  const handleContactClick = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="portfolio-app-root" className="min-h-screen bg-[#fafafa] dark:bg-[#0b0f19] text-gray-900 dark:text-gray-100 transition-colors duration-300">
      
      {/* Sticky Top Navbar */}
      <Navbar
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onResumeClick={handleOpenResume}
      />

      {/* Main Sections */}
      <main className="relative">
        {/* 1. Hero Section */}
        <HeroSection
          data={resumeData}
          onContactClick={handleContactClick}
          onResumeClick={handleOpenResume}
        />

        {/* 2. About Section */}
        <AboutSection data={resumeData} />

        {/* 3. Skills Section */}
        <SkillsSection data={resumeData} />

        {/* 4. Projects Section */}
        <ProjectsSection data={resumeData} />

        {/* 5. Experience Section */}
        <ExperienceSection data={resumeData} />

        {/* 6. Education Section */}
        <EducationSection data={resumeData} />

        {/* 7. Interactive Resume Download Call-To-Action (Download / View Modal) */}
        <section
          id="resume-cta-section"
          className="py-20 bg-gradient-to-tr from-emerald-500/10 via-blue-500/5 to-purple-500/10 border-t border-b border-gray-100 dark:border-gray-900 text-center"
        >
          <div className="max-w-3xl mx-auto px-6 space-y-6">
            <div className="inline-flex p-3 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 mb-2">
              <FileText className="w-8 h-8" />
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Looking for a comprehensive overview?
            </h2>
            
            <p className="text-sm text-gray-650 dark:text-gray-400 leading-relaxed max-w-xl mx-auto">
              Download or view my complete printable resume detailing academic frameworks, operational software platforms, and specialized AI/ML tooling in a standardized layout.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                id="cta-view-cv"
                onClick={handleOpenResume}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold text-sm shadow-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                View Digital CV in Browser
              </button>

              <button
                id="cta-download-cv"
                onClick={handleOpenResume}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Print / Download PDF
              </button>
            </div>
          </div>
        </section>

        {/* 8. Contact Section */}
        <ContactSection data={resumeData} />
      </main>

      {/* Footer Navigation */}
      <Footer data={resumeData} />

      {/* Curriculum Vitae Modal Backdrop */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={handleCloseResume}
        data={resumeData}
      />

    </div>
  );
}
