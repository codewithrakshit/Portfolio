import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";

const SideHustle = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation after component mounts
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const projects = [
    {
      title: "CodeStake",
      description: "A challenge-based learning platform where friends stake money and compete to complete learning goals. Rewards are distributed from the stake.",
      github: "https://github.com/codewithrakshit",
      tags: ["React", "Firebase", "Tailwind", "Node.js"]
    },
    {
      title: "Margdarshan",
      description: "An AI-based career suggestion tool that recommends paths based on user input and provides tailored roadmaps.",
      github: "https://github.com/codewithrakshit",
      tags: ["Python", "Flask", "OpenAI API", "JavaScript"]
    },
    {
      title: "Weather Dashboard",
      description: "A beautiful weather application that displays current weather conditions and forecasts with interactive charts and real-time data.",
      github: "https://github.com/codewithrakshit",
      tags: ["React", "JavaScript", "Weather API", "Charts"]
    },
    {
      title: "Veltro",
      description: "A modern shoe ecommerce website with stunning animations, smooth transitions, and an immersive shopping experience.",
      github: "https://github.com/codewithrakshit",
      tags: ["React", "GSAP", "E-commerce", "Animations"]
    },
    {
      title: "PlayBeats",
      description: "A fun web app that uses hand gestures (via webcam) to play instruments virtually using MediaPipe and Web Audio API.",
      github: "https://github.com/codewithrakshit",
      tags: ["HTML", "CSS", "JavaScript", "MediaPipe"]
    },
    {
      title: "Aarohan Fest Website",
      description: "The official event page for the college fest 'Aarohan,' designed with a comical world theme and highlight covers.",
      github: "https://github.com/codewithrakshit",
      tags: ["HTML", "CSS", "GSAP", "JavaScript"]
    }
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen px-6 pt-32 pb-16">
        <div 
          className={`max-w-4xl mx-auto transition-all duration-1000 ease-out ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Header Section */}
          <div className="text-center space-y-6 mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight">
              <span className="text-foreground">Side </span>
              <span className="font-semibold bg-gradient-to-r from-brand-primary to-purple-400 bg-clip-text text-transparent">
                Hustle
              </span>
            </h1>
            <div className="space-y-4">
              <p className="text-xl md:text-2xl text-text-subtle font-light">
                Where good ideas come to collect digital dust.
              </p>
              <p className="text-lg text-text-dimmed font-light">
                Current count of unfinished projects: <span className="text-brand-primary font-semibold">∞</span>
              </p>
            </div>
          </div>
          
          {/* Projects Grid */}
          <div className="space-y-12">
            {projects.map((project, index) => (
              <div 
                key={project.title}
                className="group p-8 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-all duration-500 ease-out hover:shadow-lg border border-muted/50 hover:border-muted"
              >
                <div className="space-y-6">
                  {/* Project Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h2 className="text-2xl md:text-3xl font-semibold text-foreground group-hover:text-brand-primary transition-colors duration-300">
                      {project.title}
                    </h2>
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-text-subtle hover:text-foreground transition-all duration-300 hover:scale-105 font-medium"
                    >
                      <span>View on GitHub</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                  
                  {/* Project Description */}
                  <p className="text-lg text-text-subtle leading-relaxed font-light">
                    {project.description}
                  </p>
                  
                  {/* Project Tags */}
                  <div className="flex flex-wrap gap-3">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="px-4 py-2 text-sm font-medium bg-hover-subtle text-text-dimmed rounded-full border border-muted/50 hover:border-muted transition-all duration-300 hover:scale-105"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Footer Note */}
          <div className="text-center pt-16">
            <p className="text-text-dimmed font-light text-lg">
              More projects brewing in the digital cauldron... 🧪
            </p>
          </div>
        </div>
      </main>
    </>
  );
};

export default SideHustle;