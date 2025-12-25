import React, { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Search } from "lucide-react";
import { PiBuildingOfficeBold } from "react-icons/pi";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Counter Animation States
  const [counters, setCounters] = useState({
    activeJobs: 0,
    happyUsers: 0,
    companies: 0,
    successRate: 0
  });

  // Target Numbers
  const targetNumbers = {
    activeJobs: 10000,
    happyUsers: 50000,
    companies: 500,
    successRate: 98
  };

  // Counter Animation Effect
  useEffect(() => {
    let interval;
    
    const startCounter = () => {
      interval = setInterval(() => {
        setCounters(prev => ({
          activeJobs: prev.activeJobs < targetNumbers.activeJobs 
            ? prev.activeJobs + Math.ceil(targetNumbers.activeJobs / 100)
            : targetNumbers.activeJobs,
          happyUsers: prev.happyUsers < targetNumbers.happyUsers 
            ? prev.happyUsers + Math.ceil(targetNumbers.happyUsers / 100)
            : targetNumbers.happyUsers,
          companies: prev.companies < targetNumbers.companies 
            ? prev.companies + Math.ceil(targetNumbers.companies / 50)
            : targetNumbers.companies,
          successRate: prev.successRate < targetNumbers.successRate 
            ? prev.successRate + 1
            : targetNumbers.successRate
        }));
      }, 30);
    };

    const timer = setTimeout(startCounter, 500);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  const searchjobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K+';
    }
    return num.toString();
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center bg-gradient-to-br from-slate-900 via-black to-blue-900/80 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-xl animate-bounce"></div>
      </div>

      <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
        <div className="flex flex-col gap-10 lg:gap-12 my-10 lg:my-24">
          
          {/* Premium Badge */}
          <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 backdrop-blur-2xl border-2 border-gradient-to-r border-emerald-500/40 rounded-3xl shadow-2xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-105 transition-all duration-500 mx-auto animate-float">
            <PiBuildingOfficeBold className="w-7 h-7 text-emerald-400 mr-4 drop-shadow-lg" />
            <div>
              <span className="block text-emerald-300 font-black text-xl lg:text-2xl tracking-wide leading-tight">
                #1 Job Portal
              </span>
              <span className="text-emerald-200 font-medium text-sm lg:text-base tracking-wide">
                Trusted by 50K+ Professionals
              </span>
            </div>
          </div>

          {/* Hero Content */}
          <div className="space-y-6 lg:space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.9] bg-gradient-to-r from-white via-slate-100 to-blue-200 bg-clip-text text-transparent drop-shadow-2xl lg:drop-shadow-4xl">
                Find Your <br />
                <span className="block bg-gradient-to-r from-purple-400 via-pink-500 to-orange-500 bg-clip-text text-transparent drop-shadow-4xl animate-gradient-x">
                  DREAM JOB
                </span>
              </h1>
              
              <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-8 px-4 lg:px-12">
                <div className="inline-flex px-6 py-3 bg-gradient-to-r from-blue-600/30 to-purple-600/30 backdrop-blur-xl border border-blue-500/50 rounded-2xl text-blue-300 font-bold text-lg lg:text-xl shadow-xl hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300">
                  🔍 Instant Search
                </div>
                <div className="inline-flex px-6 py-3 bg-gradient-to-r from-emerald-500/30 to-blue-500/30 backdrop-blur-xl border border-emerald-500/50 rounded-2xl text-emerald-300 font-bold text-lg lg:text-xl shadow-xl hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300">
                  🚀 Quick Apply
                </div>
              </div>
            </div>
            
            <p className="text-lg md:text-xl lg:text-2xl xl:text-3xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light bg-gradient-to-r from-slate-300 via-white to-slate-300 bg-clip-text drop-shadow-lg">
              Discover life-changing career opportunities in your preferred locations. 
              <span className="font-semibold text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text drop-shadow-md">
                Get hired faster than ever before!
              </span>
            </p>
          </div>

          {/* Premium Search Bar */}
          <div className="w-full max-w-3xl mx-auto shadow-2xl shadow-blue-500/20 ring-2 ring-blue-500/20">
            <div className="flex bg-gradient-to-r from-black/70 via-slate-900/80 to-blue-900/50 backdrop-blur-3xl border-2 border-blue-500/40 rounded-3xl items-center gap-0 overflow-hidden hover:border-blue-400/70 hover:shadow-blue-500/40 hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 group">
              <div className="px-2 py-1 bg-blue-500/20 rounded-2xl mx-4 my-3 border border-blue-500/30">
                <Search className="h-5 w-5 text-blue-300" />
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by Job Title, Company, Skills, Location..."
                className="outline-none border-none flex-1 bg-transparent px-8 py-8 text-xl lg:text-2xl xl:text-3xl text-white placeholder-slate-400 font-semibold focus:placeholder-slate-300 transition-all duration-300"
              />
              <Button 
                onClick={searchjobHandler}
                className="h-24 lg:h-28 px-10 py-8 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 hover:from-blue-700 hover:via-purple-700 hover:to-emerald-700 text-white shadow-2xl shadow-blue-500/40 hover:shadow-blue-500/60 hover:shadow-3xl hover:scale-110 transition-all duration-500 border-l-4 border-blue-500/60 rounded-l-3xl min-w-[80px] group-hover:animate-pulse"
              >
                <Search className="h-7 w-7 lg:h-8 lg:w-8" />
              </Button>
            </div>
          </div>

          {/* Enhanced Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8 max-w-5xl mx-auto pt-12">
            <div className="group relative p-8 bg-gradient-to-br from-slate-900/60 to-blue-900/40 backdrop-blur-2xl rounded-3xl border border-blue-500/30 hover:border-blue-400/60 hover:shadow-2xl hover:shadow-blue-500/40 hover:-translate-y-2 transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent w-0 group-hover:w-full transition-all duration-1000" />
              <div className="text-4xl lg:text-5xl xl:text-6xl font-black text-blue-400 mb-3 relative z-10 group-hover:scale-110 transition-transform duration-500">
                {formatNumber(counters.activeJobs)}+
              </div>
              <div className="text-slate-300 text-base lg:text-lg font-bold tracking-wide relative z-10">Live Jobs</div>
              <div className="text-blue-400 text-xs lg:text-sm font-medium mt-1 relative z-10">Updated Daily</div>
            </div>
            
            <div className="group relative p-8 bg-gradient-to-br from-slate-900/60 to-purple-900/40 backdrop-blur-2xl rounded-3xl border border-purple-500/30 hover:border-purple-400/60 hover:shadow-2xl hover:shadow-purple-500/40 hover:-translate-y-2 transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-transparent w-0 group-hover:w-full transition-all duration-1000" />
              <div className="text-4xl lg:text-5xl xl:text-6xl font-black text-purple-400 mb-3 relative z-10 group-hover:scale-110 transition-transform duration-500">
                {formatNumber(counters.happyUsers)}+
              </div>
              <div className="text-slate-300 text-base lg:text-lg font-bold tracking-wide relative z-10">Happy Users</div>
              <div className="text-purple-400 text-xs lg:text-sm font-medium mt-1 relative z-10">5-Star Rating</div>
            </div>
            
            <div className="group relative p-8 bg-gradient-to-br from-slate-900/60 to-emerald-900/40 backdrop-blur-2xl rounded-3xl border border-emerald-500/30 hover:border-emerald-400/60 hover:shadow-2xl hover:shadow-emerald-500/40 hover:-translate-y-2 transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent w-0 group-hover:w-full transition-all duration-1000" />
              <div className="text-4xl lg:text-5xl xl:text-6xl font-black text-emerald-400 mb-3 relative z-10 group-hover:scale-110 transition-transform duration-500">
                {counters.companies}+
              </div>
              <div className="text-slate-300 text-base lg:text-lg font-bold tracking-wide relative z-10">Top Companies</div>
              <div className="text-emerald-400 text-xs lg:text-sm font-medium mt-1 relative z-10">Hiring Now</div>
            </div>
            
            <div className="group relative p-8 bg-gradient-to-br from-slate-900/60 to-orange-900/40 backdrop-blur-2xl rounded-3xl border border-orange-500/30 hover:border-orange-400/60 hover:shadow-2xl hover:shadow-orange-500/40 hover:-translate-y-2 transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent w-0 group-hover:w-full transition-all duration-1000" />
              <div className="text-4xl lg:text-5xl xl:text-6xl font-black text-orange-400 mb-3 relative z-10 group-hover:scale-110 transition-transform duration-500">
                {counters.successRate}%
              </div>
              <div className="text-slate-300 text-base lg:text-lg font-bold tracking-wide relative z-10">Success Rate</div>
              <div className="text-orange-400 text-xs lg:text-sm font-medium mt-1 relative z-10">Guaranteed</div>
            </div>
          </div>

          {/* CTA Tagline */}
          <div className="pt-12 lg:pt-20">
            <p className="text-slate-400 text-lg lg:text-xl xl:text-2xl max-w-2xl mx-auto font-medium">
              <span className="text-transparent bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text drop-shadow-lg">
                Join 50K+ professionals
              </span>{" "}
              who found their dream careers with us. 
              <span className="block text-sm lg:text-base text-slate-500 mt-2 font-normal">
                Your success story starts here → 
                <span className="text-blue-400 font-bold animate-pulse">Ready to begin?</span>
              </span>
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Header;
