import React from "react";
import { Award, Briefcase, Code, GraduationCap } from "lucide-react";
import { ResumeData } from "../types";

interface AboutSectionProps {
  data: ResumeData;
}

export default function AboutSection({ data }: AboutSectionProps) {
  // Stat calculations
  const totalProjects = data.projects.length;
  const totalSkills = data.skills.reduce((acc, cat) => acc + cat.skills.length, 0);
  const totalExperienceMonths = 34; // Jul 2023 to Present ~ 3 years

  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-[#080c14] border-t border-gray-100 dark:border-gray-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <p className="text-xs font-mono font-semibold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase">
            Get to know me
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            About Myself
          </h2>
          <div className="w-12 h-1 bg-emerald-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Story Text */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
              I turn complex backend systems and AI research into clean, practical, and highly secure software solutions.
            </h3>
            
            <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              {data.bio}
            </p>

            <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              I specialize in creating software lockbox environments, implementing security at the system level with macOS kiosk modes and secure window handling overlays. Simultaneously, I construct enterprise-level cloud integrations using 
              <span className="font-medium text-emerald-600 dark:text-emerald-400"> FastAPI</span>, 
              <span className="font-medium text-emerald-600 dark:text-emerald-400"> Django</span>, and modern vector databases for state-of-the-art LLM RAG agents.
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800/50 flex gap-3.5">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 h-fit">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Pragmatic Developer</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Strong focus on building real-world software, not just hypothetical models.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800/50 flex gap-3.5">
                <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 h-fit">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Security & Lockdown Architect</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Deep expertise in cross-platform desktop security shells for high-stakes assessments.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics & Highlights Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800/50 space-y-6">
              <h4 className="font-bold text-gray-900 dark:text-white text-base">Key Highlights</h4>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-500">{totalProjects}</p>
                  <p className="text-[10px] sm:text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">Projects Built</p>
                </div>
                <div className="p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
                  <p className="text-2xl sm:text-3xl font-extrabold text-blue-500">{totalSkills}</p>
                  <p className="text-[10px] sm:text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">Tech Skills</p>
                </div>
                <div className="p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
                  <p className="text-2xl sm:text-3xl font-extrabold text-purple-500">3+</p>
                  <p className="text-[10px] sm:text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">Years Exp</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mt-0.5">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-gray-400 dark:text-gray-500 uppercase">Current Station</span>
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      Software Engineer @ OXO
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">AI backend services & kiosk lockdown modules</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-gray-400 dark:text-gray-500 uppercase">Learning Track</span>
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      Pearson BTEC HND in Computing
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Specializing in Software Engineering (Expected 2025)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Platforms Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-blue-500/5 border border-emerald-500/10 dark:border-emerald-500/5">
              <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-3">Operating Platforms</h4>
              <div className="flex flex-wrap gap-2">
                {data.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="text-xs px-3 py-1 rounded-full bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-850 shadow-xs font-medium text-gray-600 dark:text-gray-300"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
