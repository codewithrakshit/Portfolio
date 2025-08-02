import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";

const Blogs = () => {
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
          {/* Header Section */}
          <div className="text-center space-y-8 mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight">
              <span className="text-foreground">Blogs</span>
            </h1>
            <div className="space-y-6">
              <p className="text-xl md:text-2xl text-text-subtle font-light">
                Coming soon... probably.
              </p>
              <p className="text-lg text-text-dimmed font-light">
                In the meantime, you can find me procrastinating somewhere else on the internet.
              </p>
            </div>
          </div>
          
          {/* Placeholder Content */}
          <div className="text-center space-y-12">
            <div className="p-12 rounded-2xl bg-muted/30 border border-muted/50">
              <div className="space-y-6">
                <div className="text-6xl">📝</div>
                <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
                  Blog Posts Coming Soon
                </h2>
                <p className="text-lg text-text-subtle font-light max-w-2xl mx-auto">
                  I'm currently brewing some thoughts about coding, cybersecurity, and the occasional existential crisis that comes with being a developer.
                </p>
                <div className="flex justify-center space-x-8 pt-6">
                  <div className="text-center space-y-2">
                    <div className="text-2xl">🤔</div>
                    <p className="text-sm text-text-dimmed">Deep Thoughts</p>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="text-2xl">💻</div>
                    <p className="text-sm text-text-dimmed">Tech Rants</p>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="text-2xl">🔒</div>
                    <p className="text-sm text-text-dimmed">Security Stuff</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Fun Note */}
            <div className="pt-8">
              <p className="text-text-dimmed font-light text-lg">
                Until then, feel free to check out my{" "}
                <a 
                  href="/side-hustle" 
                  className="text-foreground underline decoration-text-dimmed hover:decoration-foreground transition-all duration-300 hover:text-brand-primary font-medium"
                >
                  side projects
                </a>
                {" "}or just{" "}
                <a 
                  href="/" 
                  className="text-foreground underline decoration-text-dimmed hover:decoration-foreground transition-all duration-300 hover:text-brand-primary font-medium"
                >
                  go back home
                </a>
                . 🏠
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Blogs;