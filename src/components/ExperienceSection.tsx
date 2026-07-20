import React, { useState } from "react";
import { Briefcase, Calendar, ChevronDown, ChevronUp, MapPin } from "lucide-react";
import { ResumeData } from "../types";

interface ExperienceSectionProps {
  data: ResumeData;
}

export default function ExperienceSection({ data }: ExperienceSectionProps) {
  // Store expanded state for each experience item. Defaults to showing the first one expanded
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? -1 : index);
  };

  return (
    <section
      id="experience"
      className="py-24 bg-gray-50 dark:bg-[#0b0f19]/60 border-t border-gray-100 dark:border-gray-900 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <p className="text-xs font-mono font-semibold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase">
            Professional journey
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Work Experience
          </h2>
          <div className="w-12 h-1 bg-emerald-500 mx-auto rounded-full" />
        </div>

        {/* Timeline Area */}
        <div className="relative border-l-2 border-gray-200 dark:border-gray-800 ml-4 md:ml-6 pl-6 md:pl-10 space-y-12">
          {data.experience.map((job, idx) => {
            const isExpanded = expandedIndex === idx;

            return (
              <div
                key={job.company + job.role}
                className="relative group"
                id={`experience-item-${job.company.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {/* Timeline dot */}
                <div className="absolute -left-[35px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-white dark:bg-gray-900 border-2 border-emerald-500 flex items-center justify-center shadow-xs group-hover:bg-emerald-500 group-hover:text-white transition-all">
                  <Briefcase className="w-3 h-3 text-emerald-500 group-hover:text-white transition-colors" />
                </div>

                {/* Job Card */}
                <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/80 rounded-2xl p-5 md:p-6 shadow-xs hover:shadow-md transition-all duration-300">
                  {/* Job Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                        {job.role}
                      </h3>
                      <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
                        {job.company}
                      </p>
                    </div>

                    {/* Meta info tags */}
                    <div className="flex flex-wrap gap-2 text-xs font-mono text-gray-500 dark:text-gray-400 h-fit">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        {job.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  {/* Summary of responsibilities toggle button */}
                  <button
                    onClick={() => toggleExpand(idx)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 dark:text-gray-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors cursor-pointer"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        Hide Job Highlights
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        Show Job Highlights ({job.highlights.length})
                      </>
                    )}
                  </button>

                  {/* Bullet Highlights */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-gray-50 dark:border-gray-800/50 space-y-3">
                      {job.highlights.map((bullet, bulletIdx) => (
                        <div key={bulletIdx} className="flex items-start gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                          <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                            {bullet}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
