import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";

const NotFound = () => {
  const location = useLocation();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  useEffect(() => {
    // Trigger fade-in animation after component mounts
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center px-6 pt-32">
        <div 
          className={`max-w-4xl w-full transition-all duration-1000 ease-out ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Header Section */}
          <div className="text-center space-y-8 mb-16">
            <div className="space-y-6">
              <h1 className="text-8xl md:text-9xl font-bold text-text-dimmed font-mono tracking-tighter">
                404
              </h1>
              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-light text-foreground">
                  Page not found.
                </h2>
                <h2 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-brand-primary to-purple-400 bg-clip-text text-transparent">
                  But Rakshit is.
                </h2>
              </div>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="space-y-8 max-w-3xl mx-auto">
            <div className="space-y-6 text-lg md:text-xl leading-relaxed">
              <p className="text-text-subtle font-light">
                Rakshit is a socially selective developer, part-time cybersecurity detective, and full-time side-project hoarder. He prefers slow terminals over fast trends, old-school hip hop over noise, and reading error logs over replying to WhatsApp messages.
              </p>
              <p className="text-text-subtle font-light">
                When he's not debugging JavaScript or poking around in Linux, he's probably dreaming up another project he may or may not finish, or convincing his friends to join his next "billion-dollar idea"™️.
              </p>
              <p className="text-text-subtle font-light">
                He's always open to building cool stuff or breaking boring ones. Got a fun project in mind? He's somewhere behind{" "}
                <span className="text-foreground font-medium">codewithrakshit0 [at] gmail [dot] com</span>.
              </p>
            </div>
            
            {/* Navigation Options */}
            <div className="pt-8 space-y-6">
              <p className="text-xl text-foreground font-medium text-center">
                While you're here, you can:
              </p>
              <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8">
                <Link 
                  to="/side-hustle" 
                  className="group flex items-center space-x-3 text-text-subtle hover:text-foreground transition-all duration-300 hover:scale-105 font-medium"
                >
                  <div className="p-3 rounded-full bg-muted/50 group-hover:bg-muted transition-colors duration-300 shadow-sm">
                    <span className="text-xl">🚀</span>
                  </div>
                  <span>Explore side hustles</span>
                </Link>
                <Link 
                  to="/blogs" 
                  className="group flex items-center space-x-3 text-text-subtle hover:text-foreground transition-all duration-300 hover:scale-105 font-medium"
                >
                  <div className="p-3 rounded-full bg-muted/50 group-hover:bg-muted transition-colors duration-300 shadow-sm">
                    <span className="text-xl">📝</span>
                  </div>
                  <span>Read blogs</span>
                </Link>
                <Link 
                  to="/" 
                  className="group flex items-center space-x-3 text-text-subtle hover:text-foreground transition-all duration-300 hover:scale-105 font-medium"
                >
                  <div className="p-3 rounded-full bg-muted/50 group-hover:bg-muted transition-colors duration-300 shadow-sm">
                    <span className="text-xl">🏠</span>
                  </div>
                  <span>Go back home</span>
                </Link>
              </div>
            </div>
            
            {/* Fun Footer Note */}
            <div className="text-center pt-8">
              <p className="text-text-dimmed font-light text-lg italic">
                This page might be lost, but Rakshit rarely is (unless he's in Vim). 😅
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default NotFound;
