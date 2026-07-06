import { Heart } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { personal } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <a href="#hero" className="text-lg font-bold gradient-text">
              {personal.name.split(" ")[0]}
              <span className="text-indigo-500">.</span>
            </a>
            <p className="text-xs text-gray-400 dark:text-gray-600 mt-1">
              Frontend Developer · {personal.location}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {[
              {
                icon: GitHubIcon,
                href: personal.links.github,
                label: "GitHub",
              },
              {
                icon: LinkedInIcon,
                href: personal.links.linkedin,
                label: "LinkedIn",
              },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 rounded-lg text-gray-400 dark:text-gray-600 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-600 flex items-center gap-1">
            Built with <Heart size={11} className="text-red-400 fill-red-400" />{" "}
            using React &amp; Tailwind · © {year}
          </p>
        </div>
      </div>
    </footer>
  );
}
