import React, { useState } from "react";
import { Code2, Cpu, Hammer, Layout } from "lucide-react";
import { ResumeData } from "../types";

interface SkillsSectionProps {
  data: ResumeData;
}

export default function SkillsSection({ data }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...data.skills.map((c) => c.category)];

  // Helper function to return category icons
  const getCategoryIcon = (cat: string) => {
    switch (cat.toLowerCase()) {
      case "languages":
        return <Code2 className="w-5 h-5 text-emerald-500" />;
      case "frameworks & ui":
        return <Layout className="w-5 h-5 text-blue-500" />;
      case "ai & machine learning":
        return <Cpu className="w-5 h-5 text-purple-500" />;
      default:
        return <Hammer className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <section
      id="skills"
      className="py-24 bg-gray-50 dark:bg-[#0b0f19]/60 border-t border-gray-100 dark:border-gray-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <p className="text-xs font-mono font-semibold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase">
            My Toolbox
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Technical Superpowers
          </h2>
          <div className="w-12 h-1 bg-emerald-500 mx-auto rounded-full" />
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
            A carefully selected stack of programming languages, libraries, framework paradigms, and developer tools.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-gray-900 dark:bg-emerald-500 text-white shadow-md shadow-emerald-500/10"
                  : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.skills
            .filter((cat) => selectedCategory === "All" || cat.category === selectedCategory)
            .map((catGroup, index) => (
              <div
                key={catGroup.category}
                className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {/* Category Title */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                      {getCategoryIcon(catGroup.category)}
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-base">
                      {catGroup.category}
                    </h3>
                  </div>

                  {/* Skills tags/chips */}
                  <div className="flex flex-wrap gap-2">
                    {catGroup.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-medium px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-800/40 text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-gray-800/40 hover:border-emerald-500/40 dark:hover:border-emerald-400/40 hover:bg-emerald-50/20 dark:hover:bg-emerald-500/5 transition-all duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-50 dark:border-gray-800/50 text-[11px] font-mono text-gray-400">
                  {catGroup.skills.length} core technologies
                </div>
              </div>
            ))}
        </div>

      </div>
    </section>
  );
}
