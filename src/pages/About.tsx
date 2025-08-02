import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";

const About = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation after component mounts
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      <main className="min-h-screen px-6 pt-32 pb-16">
        <div 
          className={`max-w-4xl mx-auto transition-all duration-1000 ease-out ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <article className="space-y-12">
            {/* Header Section */}
            <div className="text-center space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight">
                <span className="text-foreground">I'm </span>
                <span className="font-semibold bg-gradient-to-r from-brand-primary to-purple-400 bg-clip-text text-transparent">
                  Rakshit!
                </span>
              </h1>
            </div>
            
            {/* Content Section */}
            <div className="space-y-8 max-w-3xl mx-auto">
              <div className="space-y-8 text-base md:text-lg leading-relaxed">
                <p className="text-text-subtle font-light">
                  You've landed on the place where I drop my projects, ramblings, half-baked experiments, notes, and sometimes even things that work.
                </p>
                
                <p className="text-text-subtle font-light">
                  I'm a <strong className="text-foreground font-semibold">Web Developer</strong> and <strong className="text-foreground font-semibold">Cybersecurity enthusiast</strong> currently figuring out how to break (and fix) things on the internet.
                </p>
                
                <p className="text-text-subtle font-light">
                  Most days, you'll find me juggling between building weirdly specific tools, chasing bugs that don't exist, and pretending to be productive on <strong className="text-foreground font-semibold">Arch Linux</strong>.
                </p>
                
                <p className="text-text-subtle font-light">
                  When I'm not shipping code or digging into exploits, I like learning new stacks, collecting unfinished side projects, and low-key competing with my terminal on who crashes first.
                </p>
                
                <p className="text-text-subtle font-light">
                  Oh, and if you email me at{" "}
                  <a 
                    href="mailto:codewithrakshit0@gmail.com"
                    className="text-foreground underline decoration-text-dimmed hover:decoration-foreground transition-all duration-300 hover:text-brand-primary font-medium"
                  >
                    codewithrakshit0@gmail.com
                  </a>
                  {" "}(or maybe don't), I might actually reply.
                </p>
              </div>
              
              {/* Social Links */}
              <div className="pt-8">
                <div className="flex justify-center space-x-8">
                  <a 
                    href="https://github.com/codewithrakshit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center space-x-3 text-text-subtle hover:text-foreground transition-all duration-300 ease-out hover:scale-105"
                  >
                    <div className="p-3 rounded-full bg-muted/50 group-hover:bg-muted transition-colors duration-300 shadow-sm">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </div>
                    <span className="font-medium">GitHub</span>
                  </a>
                  <a 
                    href="https://linkedin.com/in/rakshit-kriplani"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center space-x-3 text-text-subtle hover:text-foreground transition-all duration-300 ease-out hover:scale-105"
                  >
                    <div className="p-3 rounded-full bg-muted/50 group-hover:bg-muted transition-colors duration-300 shadow-sm">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </div>
                    <span className="font-medium">LinkedIn</span>
                  </a>
                </div>
              </div>
              
              {/* Footer Note */}
              <div className="pt-8 text-center">
                <p className="text-text-dimmed font-light">
                  Enjoy the site. And if you haven't already, check out the{" "}
                  <a 
                    href="/404-test"
                    className="text-foreground underline decoration-text-dimmed hover:decoration-foreground transition-all duration-300 hover:text-brand-primary font-medium"
                  >
                    404 page
                  </a>
                  {" "}— it's not broken, it's just different. 👾
                </p>
              </div>
            </div>
          </article>
        </div>
      </main>
    </>
  );
};

export default About;
