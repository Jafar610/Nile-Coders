import useInView from "../hooks/useInView";
import { 
  SiMongodb, 
  SiExpress, 
  SiMysql, 
  SiTypescript, 
  SiTailwindcss 
} from "react-icons/si";
import { 
  FaReact, 
  FaNodeJs, 
  FaPhp, 
  FaGithub, 
  FaDocker 
} from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { TbApi } from "react-icons/tb";

const techs = [
  { name: "MongoDB", icon: SiMongodb, category: "Database", color: "text-green-500", glow: "group-hover:shadow-green-500/50" },
  { name: "Express.js", icon: SiExpress, category: "Backend", color: "text-gray-800 dark:text-gray-200", glow: "group-hover:shadow-gray-500/50" },
  { name: "React", icon: FaReact, category: "Frontend", color: "text-cyan-400", glow: "group-hover:shadow-cyan-400/50" },
  { name: "Node.js", icon: FaNodeJs, category: "Backend", color: "text-green-600", glow: "group-hover:shadow-green-600/50" },
  { name: "PHP", icon: FaPhp, category: "Backend", color: "text-indigo-400", glow: "group-hover:shadow-indigo-400/50" },
  { name: "MySQL", icon: SiMysql, category: "Database", color: "text-blue-500", glow: "group-hover:shadow-blue-500/50" },
  { name: "JavaScript", icon: IoLogoJavascript, category: "Language", color: "text-yellow-400", glow: "group-hover:shadow-yellow-400/50" },
  { name: "TypeScript", icon: SiTypescript, category: "Language", color: "text-blue-600", glow: "group-hover:shadow-blue-600/50" },
  { name: "Tailwind CSS", icon: SiTailwindcss, category: "Frontend", color: "text-teal-400", glow: "group-hover:shadow-teal-400/50" },
  { name: "Git & GitHub", icon: FaGithub, category: "DevOps", color: "text-gray-900 dark:text-white", glow: "group-hover:shadow-gray-400/50" },
  { name: "Docker", icon: FaDocker, category: "DevOps", color: "text-blue-400", glow: "group-hover:shadow-blue-400/50" },
  { name: "REST APIs", icon: TbApi, category: "Integration", color: "text-emerald-500", glow: "group-hover:shadow-emerald-500/50" },
];

const categoryColors = {
  Database: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
  Backend: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  Frontend: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  Language: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20",
  DevOps: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
  Integration: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
};

export default function Technologies() {
  const [ref, inView] = useInView();

  return (
    <section
      id="technologies"
      className="section-padding bg-slate-50 dark:bg-slate-950 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container-max relative z-10" ref={ref}>
        <div
          className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="text-blue-500 font-semibold text-sm uppercase tracking-widest">
            Tech Stack
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white mt-2">
            Technologies We <span className="gradient-text">Master</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-gray-500 dark:text-gray-400">
            The tools and frameworks we use to build modern, scalable
            applications.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {techs.map((t, i) => (
            <div
              key={t.name}
              className={`group flex flex-col items-center gap-4 p-6 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-gray-200/50 dark:border-slate-800/50 rounded-2xl cursor-default transition-all duration-500 hover:-translate-y-3 hover:shadow-xl ${t.glow} ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className={`text-5xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${t.color}`}>
                <t.icon />
              </div>
              <span className="text-sm font-bold text-gray-800 dark:text-gray-200 text-center">
                {t.name}
              </span>
              <span
                className={`text-xs px-2.5 py-1 rounded-full border font-medium ${categoryColors[t.category]}`}
              >
                {t.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
