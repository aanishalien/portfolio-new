import React, { useState } from "react";
import { ExternalLink, Github, Layers, Search } from "lucide-react";
import { ResumeData, Project } from "../types";

interface ProjectsSectionProps {
  data: ResumeData;
}

export default function ProjectsSection({ data }: ProjectsSectionProps) {
  const [filterTech, setFilterTech] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Get a unique list of top technologies for filtering
  const topTechFilters = [
    "All",
    "Python",
    "RAG",
    "FastAPI",
    "React Native",
    "FAISS",
    "Roboflow",
  ];

  // Filter projects by technology selection and search query
  const filteredProjects = data.projects.filter((project) => {
    const matchesTech =
      filterTech === "All" ||
      project.techStack.some((tech) => tech.toLowerCase() === filterTech.toLowerCase()) ||
      project.title.toLowerCase().includes(filterTech.toLowerCase());

    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesTech && matchesSearch;
  });

  return (
    <section
      id="projects"
      className="py-24 bg-white dark:bg-[#080c14] border-t border-gray-100 dark:border-gray-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <p className="text-xs font-mono font-semibold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase">
            My creations
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Featured Projects
          </h2>
          <div className="w-12 h-1 bg-emerald-500 mx-auto rounded-full" />
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
            A showcasing of systems I engineered, including production-grade RAG pipelines, computer vision models, and autonomous agents.
          </p>
        </div>

        {/* Filters and Search Bar Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          {/* Tag filters */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto justify-center md:justify-start">
            {topTechFilters.map((tech) => (
              <button
                key={tech}
                onClick={() => setFilterTech(tech)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  filterTech === tech
                    ? "bg-emerald-500 text-white shadow-sm shadow-emerald-500/25"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700/60"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>

          {/* Search bar input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
            <input
              id="project-search"
              type="text"
              placeholder="Search project or tech stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl text-sm bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              id={`project-card-${project.title.toLowerCase().replace(/\s+/g, "-")}`}
              className="group relative flex flex-col justify-between h-full bg-gray-50 dark:bg-gray-900/40 hover:bg-white dark:hover:bg-gray-900 border border-gray-250/20 dark:border-gray-800/40 hover:border-gray-200 dark:hover:border-gray-800 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
            >
              <div>
                {/* Header Row */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl">
                    <Layers className="w-5 h-5" />
                  </div>
                  
                  {project.isDevelopment ? (
                    <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 uppercase tracking-wider">
                      In Development
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 uppercase tracking-wider">
                      Completed
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Project Highlights Bullet Points */}
                <ul className="mt-4 space-y-1.5 border-t border-gray-100 dark:border-gray-800/60 pt-3 text-xs text-gray-600 dark:text-gray-400">
                  {project.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-emerald-500 mt-1 font-semibold">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer tech chips & links */}
              <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800/60">
                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* External Links */}
                <div className="flex items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      id={`project-github-${project.title.toLowerCase().replace(/\s+/g, "-")}`}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Source Code
                    </a>
                  ) : (
                    <span className="text-xs text-gray-400 dark:text-gray-600 italic">
                      Private Repository
                    </span>
                  )}

                  {project.liveUrl && (
                    <a
                      id={`project-live-${project.title.toLowerCase().replace(/\s+/g, "-")}`}
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors ml-auto"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filteredProjects.length === 0 && (
            <div className="col-span-full py-16 text-center">
              <p className="text-gray-500 dark:text-gray-400">No projects match your current filter.</p>
              <button
                onClick={() => {
                  setFilterTech("All");
                  setSearchQuery("");
                }}
                className="mt-3 text-xs font-semibold text-emerald-500 hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
