import {
  Globe,
  Plug,
  ShieldCheck,
  Server,
  Wrench,
  LayoutDashboard,
  ArrowRight
} from "lucide-react";
import useInView from "../hooks/useInView";

const services = [
  {
    icon: Globe,
    title: "Web Application Development",
    desc: "Full-stack web apps using MERN (MongoDB, Express, React, Node.js) and PHP. From MVPs to enterprise-grade platforms.",
    tags: ["React", "Node.js", "PHP", "MongoDB"],
    color: "from-blue-500 to-indigo-500",
    shadow: "shadow-blue-500/20",
    hoverShadow: "group-hover:shadow-blue-500/40",
  },
  {
    icon: Plug,
    title: "API Development & Integration",
    desc: "RESTful and GraphQL APIs built for performance and security. Seamless third-party integrations and microservices.",
    tags: ["REST", "GraphQL", "Express", "JWT"],
    color: "from-emerald-500 to-teal-500",
    shadow: "shadow-emerald-500/20",
    hoverShadow: "group-hover:shadow-emerald-500/40",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance & Testing",
    desc: "Manual and automated testing to ensure your product is bug-free, performant, and production-ready.",
    tags: ["Jest", "Cypress", "Postman", "QA"],
    color: "from-pink-500 to-rose-500",
    shadow: "shadow-pink-500/20",
    hoverShadow: "group-hover:shadow-pink-500/40",
  },
  {
    icon: Server,
    title: "System Design & Deployment",
    desc: "Scalable architecture design and cloud deployment pipelines. We set up CI/CD, Docker, and hosting environments.",
    tags: ["Docker", "CI/CD", "AWS", "Linux"],
    color: "from-purple-500 to-violet-500",
    shadow: "shadow-purple-500/20",
    hoverShadow: "group-hover:shadow-purple-500/40",
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    desc: "Ongoing support, bug fixes, performance optimization, and feature updates to keep your product running smoothly.",
    tags: ["Support", "Optimization", "Updates"],
    color: "from-orange-500 to-amber-500",
    shadow: "shadow-orange-500/20",
    hoverShadow: "group-hover:shadow-orange-500/40",
  },
  {
    icon: LayoutDashboard,
    title: "UI/UX Design & Prototyping",
    desc: "Clean, modern interfaces designed for usability. We prototype, iterate, and deliver pixel-perfect designs.",
    tags: ["Figma", "Tailwind", "Responsive"],
    color: "from-cyan-500 to-blue-500",
    shadow: "shadow-cyan-500/20",
    hoverShadow: "group-hover:shadow-cyan-500/40",
  },
];

export default function Services() {
  const [ref, inView] = useInView();

  return (
    <section
      id="services"
      className="section-padding bg-slate-50 dark:bg-slate-900 relative overflow-hidden"
    >
      {/* Animated grid background */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }}
      />
      
      {/* Soft background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none animate-pulse" />

      <div className="container-max relative z-10" ref={ref}>
        <div
          className={`text-center mb-16 transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest mb-4">
            What We Do
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white mt-2 leading-tight">
            Our <span className="gradient-text">Expertise</span>
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-gray-500 dark:text-gray-400 text-lg">
            End-to-end software development services tailored to your needs. We transform complex problems into elegant solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`group relative bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${s.hoverShadow} ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Subtle top border glow on hover */}
              <div className={`absolute top-0 left-8 right-8 h-1 bg-gradient-to-r ${s.color} rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Icon Container */}
              <div className={`w-16 h-16 bg-gradient-to-br ${s.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg ${s.shadow} transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6`}>
                <s.icon size={28} className="text-white" />
              </div>

              {/* Content */}
              <h3 className="font-bold text-gray-900 dark:text-white mb-3 text-xl group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-cyan-500 transition-colors duration-300">
                {s.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed mb-6 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors duration-300">
                {s.desc}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 bg-gray-50 dark:bg-slate-900 text-gray-600 dark:text-gray-400 text-xs rounded-lg font-medium border border-gray-100 dark:border-slate-700 transition-colors duration-300 group-hover:border-blue-200 dark:group-hover:border-blue-900/50"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Learn More link */}
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-400 dark:text-gray-500 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors duration-300 cursor-pointer w-fit">
                Learn more
                <ArrowRight size={16} className="transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
