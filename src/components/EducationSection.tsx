import React from "react";
import { BookOpen, Calendar, GraduationCap, MapPin } from "lucide-react";
import { ResumeData } from "../types";

interface EducationSectionProps {
  data: ResumeData;
}

export default function EducationSection({ data }: EducationSectionProps) {
  return (
    <section
      id="education"
      className="py-24 bg-white dark:bg-[#080c14] border-t border-gray-100 dark:border-gray-900 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <p className="text-xs font-mono font-semibold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase">
            Academics
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Education
          </h2>
          <div className="w-12 h-1 bg-emerald-500 mx-auto rounded-full" />
        </div>

        {/* Education Timeline/Cards */}
        <div className="space-y-6">
          {data.education.map((edu) => (
            <div
              key={edu.degree}
              id={`education-card-${edu.degree.toLowerCase().replace(/\s+/g, "-")}`}
              className="bg-gray-50 dark:bg-gray-900/40 border border-gray-250/20 dark:border-gray-800/60 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start"
            >
              {/* Left Academic Emblem */}
              <div className="p-4 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl shrink-0">
                <GraduationCap className="w-8 h-8" />
              </div>

              {/* Education details */}
              <div className="space-y-4 w-full">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
                    Specialization: {edu.specialization}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 text-xs font-mono text-gray-500 dark:text-gray-400">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-gray-400" />
                    {edu.institution}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {edu.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    Kandy, Sri Lanka
                  </span>
                </div>

                {/* Additional context based on Software Engineering specialization */}
                <div className="pt-4 border-t border-gray-200/50 dark:border-gray-800/50">
                  <h4 className="text-xs font-mono font-semibold uppercase text-gray-400 tracking-wider mb-2">
                    Key Focus Areas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {["Algorithms & Data Structures", "Software Architecture", "Database Systems", "Object-Oriented Programming"].map((focus) => (
                      <span
                        key={focus}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-150 dark:border-gray-700/60"
                      >
                        {focus}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
