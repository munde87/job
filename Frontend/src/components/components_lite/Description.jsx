import React, { useEffect, useState } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useParams } from "react-router-dom";
import { JOB_API_ENDPOINT, APPLICATION_API_ENDPOINT } from "@/utils/data";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setSingleJob } from "@/redux/jobSlice";
import { toast } from "sonner";
import {
  MapPin,
  DollarSign,
  Users,
  Clock,
  Briefcase,
  Calendar
} from "lucide-react";

const Description = () => {
  const params = useParams();
  const jobId = params.id;

  const { singleJob } = useSelector((store) => store.job);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user } = useSelector((store) => store.auth);

  const isIntiallyApplied =
    singleJob?.application?.some(
      (application) => application.applicant === user?._id
    ) || false;
  const [isApplied, setIsApplied] = useState(isIntiallyApplied);

  const applyJobHandler = async () => {
    try {
      const res = await axios.get(
        `${APPLICATION_API_ENDPOINT}/apply/${jobId}`,
        { withCredentials: true }
      );
      if (res.data.success) {
        setIsApplied(true);
        const updateSingleJob = {
          ...singleJob,
          applications: [...singleJob.applications, { applicant: user?._id }],
        };
        dispatch(setSingleJob(updateSingleJob));
        console.log(res.data);
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.response.data.message);
    }
  };

  useEffect(() => {
    const fetchSingleJobs = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(`${JOB_API_ENDPOINT}/get/${jobId}`, {
          withCredentials: true,
        });
        console.log("API Response:", res.data);
        if (res.data.status) {
          dispatch(setSingleJob(res.data.job));
          setIsApplied(
            res.data.job.applications.some(
              (application) => application.applicant === user?._id
            )
          );
        } else {
          setError("Failed to fetch jobs.");
        }
      } catch (error) {
        console.error("Fetch Error:", error);
        setError(error.message || "An error occurred.");
      } finally {
        setLoading(false);
      }
    };

    fetchSingleJobs();
  }, [jobId, dispatch, user?._id]);
  console.log("single jobs", singleJob);

  if (!singleJob) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-blue-900/80 flex items-center justify-center">
        <div className="text-center p-12">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-8"></div>
          <h2 className="text-2xl font-bold text-slate-300 mb-4">Loading Job Details...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black/50 to-blue-900/30 py-12 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section - Exact same structure */}
        <div className="bg-black/60 backdrop-blur-xl border border-blue-500/30 rounded-3xl p-8 lg:p-12 mb-12 shadow-2xl shadow-blue-500/20">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="flex-1">
              <h1 className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent mb-6">
                {singleJob?.title}
              </h1>
              
              {/* Badges - Same positioning */}
              <div className="flex flex-wrap gap-3 mb-6">
                <Badge className="bg-gradient-to-r from-blue-600/20 to-blue-700/20 text-blue-300 border-blue-500/40 px-4 py-2 shadow-lg">
                  {singleJob?.position} Positions
                </Badge>
                <Badge className="bg-gradient-to-r from-orange-500/20 to-orange-600/20 text-orange-300 border-orange-500/40 px-4 py-2 shadow-lg">
                  {singleJob?.salary} LPA
                </Badge>
                <Badge className="bg-gradient-to-r from-purple-500/20 to-purple-600/20 text-purple-300 border-purple-500/40 px-4 py-2 shadow-lg">
                  {singleJob?.location}
                </Badge>
                <Badge className="bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 text-emerald-300 border-emerald-500/40 px-4 py-2 shadow-lg">
                  {singleJob?.jobType}
                </Badge>
              </div>
            </div>
            
            {/* Apply Button - Same logic */}
            <div>
              <Button
                onClick={isApplied ? null : applyJobHandler}
                disabled={isApplied}
                className={`px-8 py-3 lg:px-12 lg:py-4 text-lg font-bold rounded-2xl shadow-xl transition-all duration-300 ${
                  isApplied
                    ? "bg-gradient-to-r from-slate-700 to-slate-800 cursor-not-allowed shadow-slate-500/30 border-2 border-slate-600/50 hover:shadow-slate-500/50"
                    : "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-purple-500/40 hover:shadow-purple-500/60 hover:shadow-xl hover:scale-[1.02] border-2 border-purple-500/50"
                }`}
              >
                {isApplied ? "Already Applied" : "Apply Now"}
              </Button>
            </div>
          </div>
        </div>

        {/* Description - Same structure */}
        <div className="bg-black/50 backdrop-blur-xl border border-blue-500/20 rounded-3xl p-8 lg:p-12 mb-12 shadow-2xl shadow-blue-500/10">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 border-b-2 border-blue-500/30 pb-6">
            Job Description
          </h2>
          <div className="text-lg text-slate-300 leading-relaxed whitespace-pre-wrap">
            {singleJob?.description}
          </div>
        </div>

        {/* Details Section - Exact same fields/order */}
        <div className="bg-black/50 backdrop-blur-xl border border-blue-500/20 rounded-3xl p-8 lg:p-12 shadow-2xl shadow-blue-500/10">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text">
            Job Details
          </h2>
          <div className="space-y-6 text-slate-300">
            <div className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 rounded-xl flex items-center justify-center border-2 border-blue-500/40">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
              <div className="flex-1">
                <span className="text-sm font-medium text-slate-400 block">Role</span>
                <span className="text-xl font-bold">{singleJob?.position} Open Positions</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-orange-500/50 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500/20 rounded-xl flex items-center justify-center border-2 border-orange-500/40">
                <MapPin className="w-6 h-6 text-orange-400" />
              </div>
              <div className="flex-1">
                <span className="text-sm font-medium text-slate-400 block">Location</span>
                <span className="text-xl font-bold">{singleJob?.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 rounded-xl flex items-center justify-center border-2 border-purple-500/40">
                <DollarSign className="w-6 h-6 text-purple-400" />
              </div>
              <div className="flex-1">
                <span className="text-sm font-medium text-slate-400 block">Salary</span>
                <span className="text-xl font-bold">{singleJob?.salary} LPA</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 rounded-xl flex items-center justify-center border-2 border-emerald-500/40">
                <Clock className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="flex-1">
                <span className="text-sm font-medium text-slate-400 block">Experience</span>
                <span className="text-xl font-bold">{singleJob?.experienceLevel} Year</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 rounded-xl flex items-center justify-center border-2 border-blue-500/40">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
              <div className="flex-1">
                <span className="text-sm font-medium text-slate-400 block">Total Applicants</span>
                <span className="text-xl font-bold">{singleJob?.applications?.length || 0}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 rounded-xl flex items-center justify-center border-2 border-purple-500/40">
                <Briefcase className="w-6 h-6 text-purple-400" />
              </div>
              <div className="flex-1">
                <span className="text-sm font-medium text-slate-400 block">Job Type</span>
                <span className="text-xl font-bold">{singleJob?.jobType}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 rounded-xl flex items-center justify-center border-2 border-emerald-500/40">
                <Calendar className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="flex-1">
                <span className="text-sm font-medium text-slate-400 block">Post Date</span>
                <span className="text-xl font-bold">{singleJob?.createdAt.split("T")[0]}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Description;
