import logo from "../assets/logo.png";
import { Link, Mail, Send } from "lucide-react";

const socials = [
  { icon: Send, href: "https://t.me/Habtsh_27", label: "Telegram" },
  { icon: Mail, href: "mailto:nilecoders4@gmail.com", label: "Email" },
  { icon: Link, href: "https://www.linkedin.com/company/nile-coders-plc/", label: "LinkedIn" },
];

const links = {
  Company: ["About Us", "Our Team", "Careers", "Blog"],
  Services: [
    "Web Development",
    "API Integration",
    "QA & Testing",
    "Deployment",
  ],
  Contact: ["nilecoders4@gmail.com", "+251 92 311 6522", "Addis Ababa, Ethiopia"],
};

export default function Footer() {
  const scrollTo = (id) =>
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-slate-950 text-gray-400 pt-16 pb-8">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src={logo}
                alt="Nile Coders"
                className="h-12 w-auto object-contain rounded-full border-2 border-blue-500"
              />
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Building scalable and smart web solutions. We turn ideas into
              powerful digital products.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-white font-semibold mb-4">{section}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <button
                      onClick={() =>
                        scrollTo(section === "Contact" ? "contact" : item)
                      }
                      className="text-sm hover:text-blue-400 transition-colors text-left"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p>© {new Date().getFullYear()} Nile Coders. All rights reserved.</p>
          <p>Built with React, Vite & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
