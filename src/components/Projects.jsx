import { useState } from "react";
import { ExternalLink, GitFork, X } from "lucide-react";
import useInView from "../hooks/useInView";

import obbolaImg from "../assets/projects/obbola.png";
import charityImg from "../assets/projects/charity.png";
import taskflowImg from "../assets/projects/taskflow.png";
import eduportalImg from "../assets/projects/eduportal.png";
import realestateImg from "../assets/projects/realestate.png";
import financetrackerImg from "../assets/projects/financetracker.png";

const projects = [
  {
    name: "Obbola Design Studio",
    desc: "A modern design studio website showcasing creative services, portfolio work, and brand identity solutions.",
    tech: ["React", "Netlify", "CSS3", "Responsive"],
    color: "from-blue-500 to-indigo-600",
    image: obbolaImg,
    demo: "https://obbolaandesignn.netlify.app/",
  },
  {
    name: "Alen Bezacha Charity",
    desc: "A charity organization platform to raise awareness, accept donations, and connect volunteers with causes.",
    tech: ["React", "Netlify", "Tailwind CSS", "Responsive"],
    color: "from-emerald-500 to-teal-600",
    image: charityImg,
    demo: "https://alenbezacharity.netlify.app/",
  },
  {
    name: "TaskFlow Project Manager",
    desc: "Collaborative task management app with real-time updates, kanban boards, and team chat.",
    tech: ["React", "Express", "Socket.io", "MongoDB"],
    color: "from-purple-500 to-pink-600",
    image: taskflowImg,
    demo: null,
  },
  {
    name: "EduPortal Learning Platform",
    desc: "Online learning platform with course management, video streaming, quizzes, and certificates.",
    tech: ["React", "Node.js", "AWS S3", "PostgreSQL"],
    color: "from-orange-500 to-red-500",
    image: eduportalImg,
    demo: null,
  },
  {
    name: "RealEstate Listings App",
    desc: "Property listing platform with map integration, filters, agent profiles, and inquiry forms.",
    tech: ["React", "PHP", "MySQL", "Google Maps API"],
    color: "from-cyan-500 to-blue-600",
    image: realestateImg,
    demo: null,
  },
  {
    name: "FinanceTracker Dashboard",
    desc: "Personal finance tracker with expense categorization, charts, budgets, and export reports.",
    tech: ["React", "Chart.js", "Node.js", "MongoDB"],
    color: "from-yellow-500 to-orange-500",
    image: financetrackerImg,
    demo: null,
  },
];

function PreviewModal({ url, name, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl h-[80vh] bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="flex items-center justify-between px-4 py-3 bg-gray-100 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-300 font-medium ml-2 truncate max-w-xs">
              {url}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors"
            >
              <ExternalLink size={12} /> Open
            </a>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-500 hover:text-gray-800 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              aria-label="Close preview"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* iframe */}
        <iframe
          src={url}
          title={name}
          className="w-full h-full border-0"
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      </div>
    </div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView();
  const [preview, setPreview] = useState(null);

  return (
    <section
      id="projects"
      className="section-padding bg-gray-50 dark:bg-slate-900"
    >
      <div className="container-max" ref={ref}>
        <div
          className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="text-blue-500 font-semibold text-sm uppercase tracking-widest">
            Portfolio
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white mt-2">
            Our <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-gray-500 dark:text-gray-400">
            A selection of real-world applications we've designed, built, and
            deployed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div
              key={p.name}
              className={`group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-slate-700 card-hover transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Preview thumbnail */}
              <div
                className={`h-48 flex items-center justify-center relative overflow-hidden bg-gray-100 dark:bg-slate-800`}
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/50 transition-colors duration-300" />

                {/* Hover actions */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  {p.demo && (
                    <>
                      <button
                        onClick={() => setPreview(p)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-white/90 hover:bg-white text-gray-900 text-xs font-semibold rounded-lg shadow transition-colors"
                      >
                        <ExternalLink size={13} /> Preview
                      </button>
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-4 py-2 bg-blue-600/90 hover:bg-blue-600 text-white text-xs font-semibold rounded-lg shadow transition-colors"
                      >
                        <GitFork size={13} /> Live Site
                      </a>
                    </>
                  )}
                </div>

                {/* Live badge */}
                {p.demo && (
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-1 bg-green-500/90 rounded-full">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                    <span className="text-white text-xs font-semibold">
                      Live
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                  {p.name}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-1 bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 text-xs rounded-md font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Preview modal */}
      {preview && (
        <PreviewModal
          url={preview.demo}
          name={preview.name}
          onClose={() => setPreview(null)}
        />
      )}
    </section>
  );
}
