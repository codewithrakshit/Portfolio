import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: "Blogs", href: "/blogs" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Side-Hustle", href: "/side-hustle" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-6xl px-6">
      <div className="bg-background/60 backdrop-blur-xl border border-muted/50 rounded-2xl shadow-lg">
        <div className="px-8 py-4 flex items-center justify-between">
          
          {/* Logo/Name */}
          <Link 
            to="/" 
            className="font-semibold text-xl bg-gradient-to-r from-brand-primary to-purple-400 bg-clip-text text-transparent hover:opacity-80 transition-all duration-300"
          >
            Rakshit
          </Link>

          {/* Navigation Links + Theme + Socials */}
          <div className="flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <div key={link.name} className="flex items-center">
                <Link
                  to={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    location.pathname === link.href
                      ? "text-foreground bg-muted/50 shadow-sm"
                      : "text-text-subtle hover:text-foreground hover:bg-muted/30"
                  }`}
                >
                  {link.name}
                </Link>
                {index < navLinks.length - 1 && (
                  <span className="mx-2 text-text-dimmed text-xs">•</span>
                )}
              </div>
            ))}

            {/* Divider */}
            <div className="w-px h-6 bg-muted/50 mx-2"></div>

            {/* Theme toggle */}
            <div className="flex items-center">
              <ThemeToggle />
            </div>

            {/* Divider */}
            <div className="w-px h-6 bg-muted/50 mx-2"></div>

            {/* GitHub and LinkedIn */}
            <div className="flex items-center space-x-4">
              <a
                href="https://github.com/codewithrakshit"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-text-subtle hover:text-foreground hover:bg-muted/30 transition-all duration-300"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="https://linkedin.com/in/rakshit-kriplani"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-text-subtle hover:text-foreground hover:bg-muted/30 transition-all duration-300"
              >
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
