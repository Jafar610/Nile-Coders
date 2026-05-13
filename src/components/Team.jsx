import { GitFork, Link, Send, Mail, User } from "lucide-react";
import useInView from "../hooks/useInView";

const team = [
  {
    name: "Jafar M.",
    role: "Full Stack Developer",
    specialty: "MERN Stack Lead",
    color: "from-blue-500 to-indigo-600",
    socials: [
      { icon: Mail, url: "mailto:jafarmohamed501@gmail.com" },
      { icon: Link, url: "https://www.linkedin.com/in/jafar-mohamed-89119235a/" },
      { icon: Send, url: "https://t.me/Jaf123m" },
      { icon: GitFork, url: "https://github.com/Jafar610" }
    ],
  },
  {
    name: "Zeynu M.",
    role: "Frontend Developer",
    specialty: "React & UI/UX",
    color: "from-pink-500 to-rose-600",
    socials: [
      { icon: Mail, url: "mailto:zenumohammed07@gmail.com" },
      { icon: Link, url: "https://www.linkedin.com/in/zeynu-mohammed-b6b1aa40a" },
      { icon: Send, url: "https://t.me/zed321m" },
    ],
  },
  {
    name: "Habteyesus T.",
    role: "Backend Developer",
    specialty: "Node.js & APIs",
    color: "from-emerald-500 to-teal-600",
    socials: [
      { icon: Mail, url: "mailto:habteyesustsegaye927@gmail.com" },
      { icon: Link, url: "https://www.linkedin.com/in/habteyesus-tsegaye-7a551b36b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BiFwHiBumT8y21m%2B7OmoApg%3D%3D" },
      { icon: Send, url: "https://t.me/Habtsh_27" },
    ],
  },
  {
    name: "Sanyi L.",
    role: "DevOps Engineer",
    specialty: "Docker & Deployment",
    color: "from-purple-500 to-violet-600",
    socials: [
      { icon: Mail, url: "mailto:sanyiilammeessaa4@gmail.com" },
      { icon: Link, url: "https://www.linkedin.com/in/sagni-lamesa-549329329?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
      { icon: Send, url: "https://t.me/Eccedentesiast_430" },
    ],
  },
];

export default function Team() {
  const [ref, inView] = useInView();

  return (
    <section id="team" className="section-padding bg-gray-50 dark:bg-slate-900">
      <div className="container-max" ref={ref}>
        <div
          className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="text-blue-500 font-semibold text-sm uppercase tracking-widest">
            The Team
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white mt-2">
            Meet the <span className="gradient-text">Builders</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-gray-500 dark:text-gray-400">
            Passionate developers, designers, and engineers working together to
            ship great products.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m, i) => (
            <div
              key={m.name}
              className={`group bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-slate-700 card-hover text-center transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Avatar */}
              <div
                className={`w-20 h-20 bg-gradient-to-br ${m.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg text-white`}
              >
                <User size={36} />
              </div>

              <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                {m.name}
              </h3>
              <p className="text-blue-500 font-medium text-sm mt-1">{m.role}</p>
              <p className="text-gray-400 text-xs mt-1">{m.specialty}</p>

              {/* Social links */}
              <div className="flex items-center justify-center gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                {m.socials.map((social, j) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={j}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-gray-100 dark:bg-slate-700 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-blue-500 hover:text-white transition-colors"
                      aria-label="Social link"
                    >
                      <Icon size={14} />
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
