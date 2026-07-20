import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { ResumeData } from "../types";

interface FooterProps {
  data: ResumeData;
}

export default function Footer({ data }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="main-footer"
      className="bg-gray-900 text-gray-400 py-16 border-t border-gray-800 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-gray-800">
          
          {/* Footer Left */}
          <div className="text-center md:text-left space-y-2">
            <h3 className="text-xl font-bold text-white tracking-tight">
              Aanish Rizmy<span className="text-emerald-500">.</span>
            </h3>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
              Software Engineer specializing in robust AI architectures, reliable backend systems, and desktop lockdown applications.
            </p>
          </div>

          {/* Footer Mid - Socials */}
          <div className="flex items-center gap-4">
            <a
              id="footer-github"
              href={data.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-gray-800 text-gray-400 hover:text-emerald-400 hover:bg-gray-700 transition-all"
              title="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              id="footer-linkedin"
              href={data.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-gray-800 text-gray-400 hover:text-emerald-400 hover:bg-gray-700 transition-all"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              id="footer-email"
              href={`mailto:${data.email}`}
              className="p-2.5 rounded-lg bg-gray-800 text-gray-400 hover:text-emerald-400 hover:bg-gray-700 transition-all"
              title="Email Me"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Footer Right - Back To Top */}
          <div>
            <button
              id="back-to-top-btn"
              onClick={handleScrollTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800 text-white font-semibold text-xs border border-gray-700 hover:bg-gray-700 transition-all cursor-pointer"
            >
              Back to Top
              <ArrowUp className="w-4 h-4 text-emerald-500" />
            </button>
          </div>

        </div>

        {/* Legal and metadata */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-gray-500 text-center sm:text-left">
          <p>© {currentYear} Aanish Rizmy. All rights reserved.</p>
          <p className="font-mono">
            Crafted with React & Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
}
