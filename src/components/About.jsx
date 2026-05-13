import { Target, Eye, Users, Lightbulb } from "lucide-react";
import useInView from "../hooks/useInView";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To solve real-world problems through technology by delivering reliable, scalable, and innovative software solutions.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "To become a leading software solutions provider recognized for quality, creativity, and technical excellence.",
  },
  {
    icon: Users,
    title: "Who We Are",
    text: "A team of passionate young developers — university students and early professionals — united by a love for clean code and great products.",
  },
  {
    icon: Lightbulb,
    title: "Our Approach",
    text: "We combine modern best practices with creative problem-solving to build products that are both functional and beautiful.",
  },
];

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section
      id="about"
      className="section-padding bg-gray-50 dark:bg-slate-900"
    >
      <div className="container-max" ref={ref}>
        <div
          className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="text-blue-500 font-semibold text-sm uppercase tracking-widest">
            About Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white mt-2">
            Who Are <span className="gradient-text">Nile Coders?</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-500 dark:text-gray-400 text-lg">
            We are a driven team of developers who believe technology can change
            lives. From concept to deployment, we build with purpose.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div
              key={v.title}
              className={`bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-slate-700 card-hover transition-all duration-700 delay-${i * 100} ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4">
                <v.icon size={22} className="text-blue-500" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                {v.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
