import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";

const filterData = [
  {
    filterType: "Location",
    array: [
      "Delhi",
      "Mumbai",
      "Kolhapur",
      "Pune",
      "Bangalore",
      "Hyderabad",
      "Chennai",
      "Remote",
    ],
  },
  {
    filterType: "Technology",
    array: [
      "Mern",
      "React",
      "Data Scientist",
      "Fullstack",
      "Node",
      "Python",
      "Java",
      "frontend",
      "backend",
      "mobile",
      "desktop",
    ],
  },
  {
    filterType: "Experience",
    array: ["0-3 years", "3-5 years", "5-7 years", "7+ years"],
  },
  {
    filterType: "Salary",
    array: ["0-50k", "50k-100k", "100k-200k", "200k+"],
  },
];

const Filter = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const handleChange = (value) => {
    setSelectedValue(value);
  };
  const dispatch = useDispatch();
  
  useEffect(() => {
    dispatch(setSearchedQuery(selectedValue));
  }, [selectedValue, dispatch]);

  return (
    <div className="w-full max-w-md bg-gradient-to-br from-slate-900/90 via-black/70 to-blue-900/80 backdrop-blur-3xl border border-blue-500/40 rounded-3xl shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 p-2 sm:p-6 lg:p-8">
      {/* Header */}
      <h1 className="text-3xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent text-center mb-8 drop-shadow-2xl">
        Filter Jobs
      </h1>
      
      <hr className="border-blue-500/30 mb-10 mx-4" />

      <RadioGroup value={selectedValue} onValueChange={handleChange} className="space-y-8">
        {filterData.map((data, index) => (
          <div key={index} className="space-y-4">
            {/* Filter Type Header */}
            <h2 className="text-xl font-bold bg-gradient-to-r from-slate-300 to-blue-300 bg-clip-text text-transparent pl-1">
              {data.filterType}
            </h2>

            {/* Radio Items - EXACT SAME LOGIC */}
            {data.array.map((item, indx) => {
              const itemId = `Id${index}-${indx}`;
              return (
                <div key={itemId} className="flex items-center space-x-3 p-4 bg-slate-800/60 backdrop-blur-xl hover:bg-slate-700/80 border border-slate-700/50 hover:border-blue-500/50 rounded-2xl hover:shadow-lg hover:shadow-blue-500/30 group cursor-pointer transition-all duration-400 hover:scale-[1.02]">
                  <RadioGroupItem 
                    value={item} 
                    id={itemId}
                    className="border-2 border-slate-600 bg-slate-900/50 group-hover:border-blue-400 w-5 h-5 scale-110 group-hover:scale-125"
                  />
                  <label 
                    htmlFor={itemId} 
                    className="text-lg font-semibold text-slate-300 group-hover:text-blue-300 cursor-pointer select-none flex-1"
                  >
                    {item}
                  </label>
                </div>
              );
            })}
          </div>
        ))}
      </RadioGroup>

      {/* Active Filter Display */}
      {selectedValue && (
        <div className="mt-10 p-6 bg-gradient-to-r from-blue-500/30 to-purple-500/30 backdrop-blur-xl border-2 border-blue-500/50 rounded-3xl shadow-2xl shadow-blue-500/30">
          <div className="flex items-center justify-between text-white">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Selected: {selectedValue}
            </span>
            <button
              onClick={() => setSelectedValue("")}
              className="px-6 py-2 bg-slate-800/50 hover:bg-slate-700/70 border border-slate-600/50 rounded-2xl font-bold text-slate-300 hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-slate-500/30"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Filter;
  