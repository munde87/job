import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { Button } from "../ui/button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";
import { 
  Code2, 
  Server, 
  Layers, 
  Database, 
  Brain, 
  Cloud, 
  Shield, 
  Zap, 
  Palette, 
  Image, 
  Video 
} from "lucide-react";

const Category = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Mern Developer",
  "Data Scientist",
  "DevOps Engineer",
  "Machine Learning Engineer",
  "Artificial Intelligence Engineer",
  "Cybersecurity Engineer",
  "Product Manager",
  "UX/UI Designer",
  "Graphics Engineer",
  "Graphics Designer",
  "Video Editor",
];

const categoryIcons = {
  "Frontend Developer": Code2,
  "Backend Developer": Server,
  "Full Stack Developer": Layers,
  "Mern Developer": Database,
  "Data Scientist": Brain,
  "DevOps Engineer": Cloud,
  "Machine Learning Engineer": Zap,
  "Artificial Intelligence Engineer": Brain,
  "Cybersecurity Engineer": Shield,
  "Product Manager": Layers,
  "UX/UI Designer": Palette,
  "Graphics Engineer": Image,
  "Graphics Designer": Palette,
  "Video Editor": Video,
};

const Categories = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const searchjobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div className="py-20 bg-gradient-to-b from-slate-900/50 to-black/60 backdrop-blur-xl">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-2xl mb-4">
          Job Categories
        </h1>
        <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Explore thousands of opportunities across <span className="font-bold text-blue-400">14+ tech categories</span>
        </p>
      </div>

      {/* Categories Carousel */}
      <div className="max-w-7xl mx-auto px-4">
        <Carousel 
          className="w-full max-w-6xl mx-auto"
          opts={{
            align: "start",
            scrollAmount: 320, // Custom scroll amount
            loop: true,
          }}
        >
          <CarouselContent className="-ml-4 md:-ml-6">
            {Category.map((category, index) => {
              const IconComponent = categoryIcons[category] || Code2;
              return (
                <CarouselItem 
                  key={index}
                  className="pl-4 md:pl-6 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 py-2"
                >
                  <div className="group">
                    <Button
                      onClick={() => searchjobHandler(category)}
                      className="h-28 lg:h-32 w-full bg-gradient-to-br from-slate-800/60 to-blue-900/40 backdrop-blur-xl border-2 border-blue-500/30 hover:border-blue-400/60 hover:bg-blue-500/10 hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-2 hover:scale-[1.02] transition-all duration-500 rounded-2xl p-6 lg:p-8 text-left flex flex-col items-start gap-3 shadow-xl group-hover:shadow-blue-500/40"
                    >
                      <div className="flex items-center space-x-3 w-full">
                        <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-2 border-blue-500/40 rounded-2xl flex items-center justify-center group-hover:bg-blue-500/40 group-hover:border-blue-400/70 p-2 flex-shrink-0">
                          <IconComponent className="w-6 h-6 lg:w-7 lg:h-7 text-blue-400 group-hover:text-blue-300 transition-all duration-300" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-lg lg:text-xl font-bold text-white group-hover:text-blue-300 transition-colors line-clamp-2">
                            {category}
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-1 bg-gradient-to-r from-blue-500/0 via-blue-500 to-blue-500/0 group-hover:from-blue-500/50 group-hover:to-blue-500/50 rounded-full transition-all duration-500 origin-left transform scale-x-0 group-hover:scale-x-100" />
                    </Button>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <div className="flex gap-2 pt-8 justify-center lg:justify-start">
            <CarouselPrevious className="h-14 w-14 bg-slate-800/50 hover:bg-blue-500/30 border border-blue-500/30 text-blue-400 hover:text-blue-300 hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 rounded-2xl" />
            <CarouselNext className="h-14 w-14 bg-slate-800/50 hover:bg-blue-500/30 border border-blue-500/30 text-blue-400 hover:text-blue-300 hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 rounded-2xl" />
          </div>
        </Carousel>
      </div>

      {/* Stats */}
      <div className="text-center mt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="p-8 bg-slate-900/40 backdrop-blur-xl rounded-3xl border border-blue-500/20">
            <span className="text-4xl md:text-5xl font-black text-blue-400">14+</span>
            <p className="text-slate-400 text-lg font-semibold mt-2">Categories</p>
          </div>
          <div className="p-8 bg-slate-900/40 backdrop-blur-xl rounded-3xl border border-purple-500/20">
            <span className="text-4xl md:text-5xl font-black text-purple-400">50K+</span>
            <p className="text-slate-400 text-lg font-semibold mt-2">Job Listings</p>
          </div>
          <div className="p-8 bg-slate-900/40 backdrop-blur-xl rounded-3xl border border-emerald-500/20">
            <span className="text-4xl md:text-5xl font-black text-emerald-400">98%</span>
            <p className="text-slate-400 text-lg font-semibold mt-2">Match Rate</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
