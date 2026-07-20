import React from "react";
import { Download, Printer, X, Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import { ResumeData } from "../types";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: ResumeData;
}

export default function ResumeModal({ isOpen, onClose, data }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "public/resume/AanishRizmy_Resume.pdf";
    link.download = "AanishRizmy_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="resume-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto"
    >
      <div
        id="resume-modal-content"
        className="relative w-full max-w-4xl bg-white text-gray-900 rounded-2xl shadow-2xl flex flex-col my-8 border border-gray-100 max-h-[90vh]"
      >
        {/* Header toolbar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-150 bg-gray-50 rounded-t-2xl">
          <h3 className="font-bold text-gray-850 text-base flex items-center gap-2">
            Curriculum Vitae
          </h3>

          <div className="flex items-center gap-3">
            {/* Print trigger */}
            <button
              id="resume-print-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>
            {/* Download trigger */}
            <button
              id="resume-download-btn"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </button>

            {/* Close button */}
            <button
              id="resume-close-btn"
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-gray-200/80 text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Paper Container (scrollable & styling for high fidelity printing) */}
        <div className="overflow-y-auto p-8 sm:p-12 md:p-16 flex-1 print:p-0 print:overflow-visible">
          <div className="max-w-3xl mx-auto space-y-10 print:space-y-6">
            
            {/* Candidate Identity */}
            <div className="text-center space-y-3 pb-8 border-b border-gray-200">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
                {data.name}
              </h1>
              <p className="text-sm font-semibold tracking-wide text-emerald-600 uppercase">
                {data.title}
              </p>

              {/* Contact Information Ribbon */}
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs text-gray-600">
                <a href={`mailto:${data.email}`} className="hover:text-emerald-500 hover:underline inline-flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-gray-400" />
                  {data.email}
                </a>
                <span className="hidden sm:inline text-gray-300">•</span>
                <a href={`tel:${data.phone.replace(/\s+/g, "")}`} className="hover:text-emerald-500 hover:underline inline-flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-gray-400" />
                  {data.phone}
                </a>
                <span className="hidden sm:inline text-gray-300">•</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" />
                  {data.location}
                </span>
              </div>

              {/* Social Ribbon */}
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-xs text-gray-600">
                <a href={data.linkedin} target="_blank" rel="noreferrer" className="hover:text-emerald-500 hover:underline inline-flex items-center gap-1">
                  <Linkedin className="w-3.5 h-3.5 text-gray-400" />
                  linkedin.com/in/aanish-rizmy
                </a>
                <span className="hidden sm:inline text-gray-300">•</span>
                <a href={data.github} target="_blank" rel="noreferrer" className="hover:text-emerald-500 hover:underline inline-flex items-center gap-1">
                  <Github className="w-3.5 h-3.5 text-gray-400" />
                  github.com/aanishalien
                </a>
              </div>
            </div>

            {/* Education Block */}
            <div className="space-y-4">
              <h2 className="text-sm font-extrabold tracking-widest text-gray-900 uppercase border-b-2 border-gray-900 pb-1.5">
                Education
              </h2>
              {data.education.map((edu) => (
                <div key={edu.degree} className="flex justify-between items-start gap-4 text-xs">
                  <div>
                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                    <p className="text-gray-600">Specialization: {edu.specialization} | Kandy, Sri Lanka</p>
                  </div>
                  <span className="font-semibold text-gray-500 shrink-0">{edu.duration}</span>
                </div>
              ))}
            </div>

            {/* Work Experience Block */}
            <div className="space-y-6">
              <h2 className="text-sm font-extrabold tracking-widest text-gray-900 uppercase border-b-2 border-gray-900 pb-1.5">
                Work Experience
              </h2>
              {data.experience.map((job) => (
                <div key={job.company + job.role} className="space-y-2.5 text-xs">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3 className="font-bold text-gray-950">{job.company}</h3>
                      <p className="text-emerald-600 font-semibold">{job.role}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-bold text-gray-500 block">{job.duration}</span>
                      <span className="text-gray-400">{job.location}</span>
                    </div>
                  </div>
                  <ul className="list-disc pl-4 space-y-1.5 text-gray-600 leading-relaxed">
                    {job.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Projects Block */}
            <div className="space-y-6">
              <h2 className="text-sm font-extrabold tracking-widest text-gray-900 uppercase border-b-2 border-gray-900 pb-1.5">
                Projects
              </h2>
              {data.projects.map((project) => (
                <div key={project.title} className="space-y-2 text-xs">
                  <div className="flex justify-between items-baseline gap-4">
                    <h3 className="font-bold text-gray-950">
                      {project.title}
                      <span className="font-normal text-gray-500 ml-1.5">
                        | {project.techStack.join(" | ")}
                      </span>
                    </h3>
                  </div>
                  <ul className="list-disc pl-4 space-y-1.5 text-gray-600 leading-relaxed">
                    {project.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Technical Skills Block */}
            <div className="space-y-4">
              <h2 className="text-sm font-extrabold tracking-widest text-gray-900 uppercase border-b-2 border-gray-900 pb-1.5">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 gap-y-3 text-xs leading-relaxed">
                {data.skills.map((catGroup) => (
                  <div key={catGroup.category} className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                    <span className="sm:col-span-3 font-bold text-gray-900">{catGroup.category}:</span>
                    <span className="sm:col-span-9 text-gray-600">{catGroup.skills.join(", ")}</span>
                  </div>
                ))}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                  <span className="sm:col-span-3 font-bold text-gray-900">Platforms:</span>
                  <span className="sm:col-span-9 text-gray-600">{data.platforms.join(", ")}</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Action Button Footer */}
        <div className="px-6 py-4 border-t border-gray-150 bg-gray-50 flex items-center justify-between rounded-b-2xl">
          <p className="text-[11px] font-mono text-gray-400">
            Aanish Rizmy • CV Document Model
          </p>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-white bg-gray-900 hover:bg-gray-850 rounded-lg cursor-pointer transition-colors"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
}
