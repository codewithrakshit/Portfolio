import { useEffect, useState, useRef } from "react";
import Navbar from "@/components/Navbar";

const Dashboard = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentDate] = useState(new Date());
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation after component mounts
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Mock data - you can replace with real data later
  const workoutData = {
    lastWorkout: "2 days ago",
    lastWorkoutLocation: "at gym",
    gymVisitPercentage: "68.5%",
    totalWorkouts: "89",
    workoutStreak: "3 weeks",
    currentStreakLocation: "at gym"
  };

  const locationData = {
    currentLocation: "Rajasthan, India",
    upcomingTrips: "No upcoming trips found"
  };

  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const calendarDays = generateCalendarDays();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <>
      <Navbar />
      <main className="min-h-screen px-6 pt-32 pb-16">
        <div 
          className={`max-w-6xl mx-auto transition-all duration-1000 ease-out ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Header Section */}
          <div className="text-center space-y-6 mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight">
              <span className="text-foreground">Dashboard</span>
            </h1>
            <div className="space-y-4 max-w-3xl mx-auto">
              <p className="text-lg md:text-xl text-text-subtle font-light leading-relaxed">
                Welcome to my little personal realtime-dashboard. I'm putting me and my bike's whole life in a single database. It aims to track the trend and the impact of these factors in my day-to-day life over time.
              </p>
              <p className="text-base text-text-dimmed font-light">
                Idea or suggestions? I'd love to hear{" "}
                <a 
                  href="mailto:codewithrakshit0@gmail.com"
                  className="text-foreground underline decoration-text-dimmed hover:decoration-foreground transition-all duration-300 hover:text-brand-primary font-medium"
                >
                  from you
                </a>
                {" "}💡
              </p>
            </div>
          </div>

          {/* Location Section */}
          <div className="mb-12">
            <div className="bg-muted/30 rounded-2xl p-8 border border-muted/50">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-muted/50">
                  {!imageError ? (
                    <img 
                      src="/profile-pic.jpg" 
                      alt="Rakshit" 
                      className="w-full h-full object-cover"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-r from-brand-primary to-purple-400 flex items-center justify-center text-2xl font-bold text-white">
                      R
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <p className="text-lg text-text-subtle font-light">
                    Rakshit is currently in{" "}
                    <span className="text-foreground font-semibold bg-gradient-to-r from-brand-primary to-purple-400 bg-clip-text text-transparent">
                      {locationData.currentLocation}
                    </span>
                  </p>
                  <p className="text-sm text-text-dimmed font-light">
                    {locationData.upcomingTrips}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Workout Tracker Section */}
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
                Workout Tracker 💪
              </h2>
              <span className="text-sm text-text-dimmed font-light">
                tracks my workout sessions, health & fitness
              </span>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Calendar */}
              <div className="bg-muted/30 rounded-2xl p-6 border border-muted/50">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </h3>
                  <div className="grid grid-cols-7 gap-1">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                      <div key={day} className="text-center text-sm text-text-dimmed font-medium py-2">
                        {day}
                      </div>
                    ))}
                    {calendarDays.map((date, index) => {
                      const isCurrentMonth = date.getMonth() === currentDate.getMonth();
                      const isToday = date.toDateString() === currentDate.toDateString();
                      const isWorkoutDay = Math.random() > 0.7; // Mock data
                      
                      return (
                        <div
                          key={index}
                          className={`text-center text-sm py-2 rounded-lg transition-all duration-200 ${
                            isToday
                              ? 'bg-brand-primary text-white font-semibold'
                              : isWorkoutDay && isCurrentMonth
                              ? 'bg-green-500/20 text-green-400 font-medium'
                              : isCurrentMonth
                              ? 'text-foreground'
                              : 'text-text-dimmed'
                          }`}
                        >
                          {date.getDate()}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Workout Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/30 rounded-xl p-6 border border-muted/50 space-y-2">
                  <p className="text-sm text-text-dimmed font-light">Rakshit last worked out</p>
                  <p className="text-2xl font-bold text-foreground">{workoutData.lastWorkout}</p>
                  <p className="text-sm text-text-dimmed">{workoutData.lastWorkoutLocation}</p>
                </div>
                
                <div className="bg-muted/30 rounded-xl p-6 border border-muted/50 space-y-2">
                  <p className="text-sm text-text-dimmed font-light">Rakshit's gym visit</p>
                  <p className="text-2xl font-bold text-foreground">{workoutData.gymVisitPercentage}</p>
                  <p className="text-sm text-text-dimmed">of days</p>
                </div>
                
                <div className="bg-muted/30 rounded-xl p-6 border border-muted/50 space-y-2">
                  <p className="text-sm text-text-dimmed font-light">Total workouts</p>
                  <p className="text-2xl font-bold text-foreground">{workoutData.totalWorkouts}</p>
                  <p className="text-sm text-text-dimmed">this year</p>
                </div>
                
                <div className="bg-muted/30 rounded-xl p-6 border border-muted/50 space-y-2">
                  <p className="text-sm text-text-dimmed font-light">Workout streak</p>
                  <p className="text-2xl font-bold text-foreground">{workoutData.workoutStreak}</p>
                  <p className="text-sm text-text-dimmed">{workoutData.currentStreakLocation}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Coming Soon Section */}
          <div className="mt-16 text-center">
            <div className="bg-muted/30 rounded-2xl p-8 border border-muted/50">
              <div className="space-y-4">
                <div className="text-4xl">🚀</div>
                <h3 className="text-xl font-semibold text-foreground">
                  More Metrics Coming Soon
                </h3>
                <p className="text-text-subtle font-light max-w-2xl mx-auto">
                  I'm working on adding more personal metrics like coding hours, reading progress, 
                  side project updates, and maybe even my coffee consumption. Stay tuned! ☕
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Dashboard; 