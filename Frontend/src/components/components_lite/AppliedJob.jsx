import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";
import { useSelector } from "react-redux";
import {
  Calendar,
  Briefcase,
  Building2,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react";

const AppliedJob = () => {
  const { allAppliedJobs } = useSelector((store) => store.job);

  const getStatusConfig = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return {
          color: "bg-gradient-to-r from-emerald-500 to-green-600",
          text: "Accepted",
          icon: CheckCircle2,
          glow: "shadow-emerald-500/50"
        };
      case "rejected":
        return {
          color: "bg-gradient-to-r from-red-500 to-rose-600",
          text: "Rejected",
          icon: XCircle,
          glow: "shadow-red-500/50"
        };
      case "shortlisted":
        return {
          color: "bg-gradient-to-r from-blue-500 to-indigo-600",
          text: "Shortlisted",
          icon: Clock,
          glow: "shadow-blue-500/50"
        };
      default:
        return {
          color: "bg-gradient-to-r from-slate-500 to-slate-600",
          text: "Pending",
          icon: Clock,
          glow: "shadow-slate-500/30"
        };
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="bg-gradient-to-b from-slate-900/50 to-black/60 backdrop-blur-xl rounded-3xl border border-blue-500/20 shadow-2xl shadow-blue-500/10 p-8 lg:p-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent mb-2">
            Applied Jobs
          </h1>
          <p className="text-xl text-slate-400 font-medium">
            Track your application status
          </p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-slate-300">
            {allAppliedJobs.length || 0}
          </span>
          <span className="text-slate-500 font-medium ml-2">Applications</span>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-black/40 backdrop-blur-xl border border-blue-500/20 rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/10">
        <Table>
          <TableHeader className="bg-gradient-to-r from-slate-800 to-blue-900/30 backdrop-blur-sm">
            <TableRow className="hover:bg-transparent border-b-2 border-blue-500/20">
              <TableHead className="font-bold text-lg text-blue-300 w-32">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Date Applied
                </div>
              </TableHead>
              <TableHead className="font-bold text-lg text-blue-300">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5" />
                  Job Title
                </div>
              </TableHead>
              <TableHead className="font-bold text-lg text-blue-300">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  Company
                </div>
              </TableHead>
              <TableHead className="font-bold text-lg text-blue-300 text-right">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          
          <TableBody className="divide-y divide-blue-500/10">
            {allAppliedJobs.length <= 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-20">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="w-24 h-24 bg-slate-800/50 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-600">
                      <Briefcase className="w-10 h-10 text-slate-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-300">
                      No Applications Yet
                    </h3>
                    <p className="text-slate-500 max-w-md mx-auto text-center leading-relaxed">
                      You haven't applied to any jobs yet. Start exploring our job listings and 
                      apply to your dream roles!
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              allAppliedJobs.map((appliedJob, index) => {
                const statusConfig = getStatusConfig(appliedJob?.status);
                const IconComponent = statusConfig.icon;
                
                return (
                  <TableRow 
                    key={appliedJob._id || index}
                    className="group hover:bg-slate-800/50 hover:border-blue-500/30 transition-all duration-300 border-b border-slate-800/50 hover:shadow-lg hover:shadow-blue-500/20"
                  >
                    <TableCell className="font-medium text-slate-300">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center border border-blue-500/30">
                          <Calendar className="w-5 h-5 text-blue-400" />
                        </div>
                        <span>{formatDate(appliedJob?.createdAt)}</span>
                      </div>
                    </TableCell>
                    
                    <TableCell className="font-semibold text-white group-hover:text-blue-300 transition-colors max-w-md">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full animate-pulse" />
                        {appliedJob.job?.title}
                      </div>
                    </TableCell>
                    
                    <TableCell className="font-semibold text-slate-200 group-hover:text-purple-300 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500/20 to-green-500/20 rounded-xl flex items-center justify-center border border-emerald-500/30 p-1">
                          <Building2 className="w-6 h-6 text-emerald-400" />
                        </div>
                        {appliedJob.job?.company?.name}
                      </div>
                    </TableCell>
                    
                    <TableCell className="text-right">
                      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl font-bold text-sm shadow-lg ${statusConfig.glow} transition-all duration-300 hover:scale-105 group-hover:scale-100`}>
                        <IconComponent className="w-4 h-4" />
                        <span className={statusConfig.color + " bg-clip-text text-transparent"}>
                          {statusConfig.text}
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Table Footer Stats */}
      {allAppliedJobs.length > 0 && (
        <div className="mt-8 pt-8 border-t-2 border-blue-500/20 bg-slate-900/40 backdrop-blur-xl rounded-2xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-2xl font-black text-emerald-400">{allAppliedJobs.filter(job => job.status === "accepted").length}</div>
              <div className="text-slate-400 text-sm font-medium mt-1">Accepted</div>
            </div>
            <div>
              <div className="text-2xl font-black text-blue-400">{allAppliedJobs.filter(job => job.status === "shortlisted" || !job.status).length}</div>
              <div className="text-slate-400 text-sm font-medium mt-1">Pending</div>
            </div>
            <div>
              <div className="text-2xl font-black text-red-400">{allAppliedJobs.filter(job => job.status === "rejected").length}</div>
              <div className="text-slate-400 text-sm font-medium mt-1">Rejected</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppliedJob;
