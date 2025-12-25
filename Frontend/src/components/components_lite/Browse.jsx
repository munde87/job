import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Job1 from "./Job1";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { Search, Filter, Briefcase, MapPin } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const Browse = () => {
  useGetAllJobs();
  const { allJobs, searchedQuery } = useSelector((store) => store.job);
  const dispatch = useDispatch();
  const [activeFilters, setActiveFilters] = useState({
    remote: false,
    fullTime: true,
    contract: false
  });
  const [sortBy, setSortBy] = useState("latest");

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, [dispatch]);

  const filteredJobs = allJobs.filter(job => {
    if (searchedQuery && !job.title.toLowerCase().includes(searchedQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black/50 to-blue-900/30">
      <Navbar />
      
      {/* Hero Search Results Header */}
      <div className="bg-gradient-to-r from-blue-900/40 to-purple-900/40 backdrop-blur-xl border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-black/40 backdrop-blur-xl border border-blue-500/30 rounded-3xl mb-8 mx-auto max-w-max shadow-2xl shadow-blue-500/20">
              <Search className="w-6 h-6 text-blue-400" />
              <h1 className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-blue-400 via-white to-purple-400 bg-clip-text text-transparent">
                {searchedQuery ? `"${searchedQuery}"` : "Latest Jobs"}
              </h1>
              <div className="w-px h-12 bg-blue-500/30" />
              <span className="text-2xl font-bold text-slate-300">{filteredJobs.length}</span>
              <span className="text-slate-400 font-medium">Jobs Found</span>
            </div>
            <p className="text-xl lg:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              {searchedQuery 
                ? `Showing ${filteredJobs.length} jobs matching "${searchedQuery}"`
                : "Discover your next career opportunity from thousands of active listings"
              }
            </p>
          </div>

          {/* Filters & Sorting */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-center lg:items-end justify-between mb-12">
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 px-6 py-3 bg-slate-800/50 backdrop-blur-xl border border-blue-500/30 rounded-2xl text-slate-300 hover:border-blue-400/50 transition-all">
                <Filter className="w-5 h-5" />
                <span className="font-medium">Filters</span>
              </div>
              <Button
                variant="ghost"
                className={`px-6 py-3 rounded-2xl font-medium transition-all ${
                  activeFilters.fullTime 
                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-emerald-500/20" 
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-300"
                }`}
                onClick={() => setActiveFilters(prev => ({...prev, fullTime: !prev.fullTime}))}
              >
                Full Time
              </Button>
              <Button
                variant="ghost"
                className={`px-6 py-3 rounded-2xl font-medium transition-all ${
                  activeFilters.remote 
                    ? "bg-blue-500/20 border-blue-500/50 text-blue-300 shadow-blue-500/20" 
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-300"
                }`}
                onClick={() => setActiveFilters(prev => ({...prev, remote: !prev.remote}))}
              >
                Remote
              </Button>
              <Button
                variant="ghost"
                className={`px-6 py-3 rounded-2xl font-medium transition-all ${
                  activeFilters.contract 
                    ? "bg-purple-500/20 border-purple-500/50 text-purple-300 shadow-purple-500/20" 
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-300"
                }`}
                onClick={() => setActiveFilters(prev => ({...prev, contract: !prev.contract}))}
              >
                Contract
              </Button>
            </div>

            {/* Sorting */}
            <div className="flex items-center gap-2 bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-2">
              <span className="text-slate-400 text-sm px-3">Sort by:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-slate-300 px-4 py-2 rounded-xl border-none outline-none cursor-pointer hover:text-white"
              >
                <option value="latest" className="bg-slate-800 text-slate-300">Latest</option>
                <option value="salary-high" className="bg-slate-800 text-slate-300">Salary (High-Low)</option>
                <option value="salary-low" className="bg-slate-800 text-slate-300">Salary (Low-High)</option>
                <option value="company" className="bg-slate-800 text-slate-300">Company A-Z</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-32">
        {filteredJobs.length === 0 ? (
          <div className="text-center py-32">
            <div className="w-32 h-32 bg-slate-800/50 rounded-3xl flex items-center justify-center mx-auto mb-8 border-2 border-dashed border-slate-600">
              <Briefcase className="w-16 h-16 text-slate-500" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-slate-300 mb-4">
              No Jobs Found
            </h2>
            <p className="text-xl text-slate-500 max-w-md mx-auto mb-8 leading-relaxed">
              Try adjusting your search or filters. There are thousands of other opportunities waiting for you!
            </p>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-6 font-bold shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 rounded-2xl">
              Browse All Jobs
            </Button>
          </div>
        ) : (
          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-6 lg:gap-8`}>
            {filteredJobs.map((job) => (
              <Job1 key={job._id} job={job} />
            ))}
          </div>
        )}
        
        {/* Load More / Pagination */}
        {filteredJobs.length > 0 && (
          <div className="text-center mt-20">
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-12 py-8 font-bold shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 rounded-3xl text-white transform hover:-translate-y-1 transition-all duration-300">
              <span>Load More Jobs</span>
              <Briefcase className="ml-2 w-5 h-5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Browse;
