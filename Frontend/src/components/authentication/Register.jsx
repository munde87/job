import React, { useEffect, useState } from "react";
import Navbar from "../components_lite/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/utils/data";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";

const Register = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    password: "",
    role: "",
    phoneNumber: "",
    pancard: "",
    adharcard: "",
    file: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((store) => store.auth);
  
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  
  const ChangeFilehandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("password", input.password);
    formData.append("pancard", input.pancard);
    formData.append("adharcard", input.adharcard);
    formData.append("role", input.role);
    formData.append("phoneNumber", input.phoneNumber);
    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_ENDPOINT}/register`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      const errorMessage = error.response
        ? error.response.data.message
        : "An unexpected error occurred.";
      toast.error(errorMessage);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const { user } = useSelector((store) => store.auth);
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-blue-900/90">
      <Navbar />
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] py-12 px-4">
        <div className="w-full max-w-2xl">
          {/* Compact Header */}
          <div className="text-center mb-10">
            <h1 className="font-black text-3xl bg-gradient-to-r from-blue-400 via-purple-400 to-blue-500 bg-clip-text text-transparent mb-3">
              Create Account
            </h1>
            <p className="text-slate-400 text-lg">Join as Student or Recruiter</p>
          </div>
          
          {/* Compact Form Container */}
          <div className="bg-black/70 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-8 shadow-2xl shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-300">
            <form onSubmit={submitHandler} className="space-y-6">
              
              {/* Compact 2 Column Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left Column - Compact */}
                <div className="space-y-5">
                  <div>
                    <Label className="text-blue-300 font-semibold text-sm uppercase tracking-wider mb-2 block">
                      Full Name
                    </Label>
                    <Input
                      type="text"
                      value={input.fullname}
                      name="fullname"
                      onChange={changeEventHandler}
                      placeholder="John Doe"
                      className="h-12 bg-slate-900/60 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500/50 rounded-xl px-4 transition-all duration-200"
                    />
                  </div>

                  <div>
                    <Label className="text-blue-300 font-semibold text-sm uppercase tracking-wider mb-2 block">
                      Email
                    </Label>
                    <Input
                      type="email"
                      value={input.email}
                      name="email"
                      onChange={changeEventHandler}
                      placeholder="johndoe@gmail.com"
                      className="h-12 bg-slate-900/60 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500/50 rounded-xl px-4 transition-all duration-200"
                    />
                  </div>

                  <div>
                    <Label className="text-blue-300 font-semibold text-sm uppercase tracking-wider mb-2 block">
                      Password
                    </Label>
                    <Input
                      type="password"
                      value={input.password}
                      name="password"
                      onChange={changeEventHandler}
                      placeholder="********"
                      className="h-12 bg-slate-900/60 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500/50 rounded-xl px-4 transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Right Column - Compact */}
                <div className="space-y-5">
                  <div>
                    <Label className="text-blue-300 font-semibold text-sm uppercase tracking-wider mb-2 block">
                      Phone
                    </Label>
                    <Input
                      type="tel"
                      value={input.phoneNumber}
                      name="phoneNumber"
                      onChange={changeEventHandler}
                      placeholder="+91 9876543210"
                      className="h-12 bg-slate-900/60 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500/50 rounded-xl px-4 transition-all duration-200"
                    />
                  </div>

                  <div>
                    <Label className="text-blue-300 font-semibold text-sm uppercase tracking-wider mb-2 block">
                      PAN Card
                    </Label>
                    <Input
                      type="text"
                      value={input.pancard}
                      name="pancard"
                      onChange={changeEventHandler}
                      placeholder="ABCDE1234F"
                      className="h-12 bg-slate-900/60 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500/50 rounded-xl px-4 transition-all duration-200"
                    />
                  </div>

                  <div>
                    <Label className="text-blue-300 font-semibold text-sm uppercase tracking-wider mb-2 block">
                      Aadhar
                    </Label>
                    <Input
                      type="text"
                      value={input.adharcard}
                      name="adharcard"
                      onChange={changeEventHandler}
                      placeholder="123456789012"
                      className="h-12 bg-slate-900/60 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500/50 rounded-xl px-4 transition-all duration-200"
                    />
                  </div>
                </div>
              </div>

              {/* Compact Role Selection */}
              <div className="bg-slate-900/40 p-6 rounded-xl border border-blue-500/20">
                <Label className="text-blue-300 font-bold text-lg mb-4 block text-center">
                  Register As
                </Label>
                <div className="flex items-center justify-center gap-8">
                  <label className="flex items-center space-x-3 p-3 rounded-lg cursor-pointer hover:bg-blue-500/10 hover:scale-105 transition-all duration-200 group">
                    <Input
                      type="radio"
                      name="role"
                      value="Student"
                      checked={input.role === "Student"}
                      onChange={changeEventHandler}
                      className="w-5 h-5 accent-blue-500 border-blue-500/50"
                    />
                    <span className="text-blue-300 font-semibold group-hover:text-blue-200">Student</span>
                  </label>
                  
                  <label className="flex items-center space-x-3 p-3 rounded-lg cursor-pointer hover:bg-purple-500/10 hover:scale-105 transition-all duration-200 group">
                    <Input
                      type="radio"
                      name="role"
                      value="Recruiter"
                      checked={input.role === "Recruiter"}
                      onChange={changeEventHandler}
                      className="w-5 h-5 accent-purple-500 border-purple-500/50"
                    />
                    <span className="text-purple-300 font-semibold group-hover:text-purple-200">Recruiter</span>
                  </label>
                </div>
              </div>

              {/* Compact File Upload */}
              <div className="p-4 bg-slate-900/30 rounded-xl border-2 border-dashed border-blue-500/30 hover:border-blue-400/50 transition-all duration-200">
                <Label className="text-blue-300 font-semibold text-sm block mb-2">Profile Photo</Label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={ChangeFilehandler}
                  className="w-full bg-transparent text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
                />
              </div>

              {/* Submit Button */}
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
                </div>
              ) : (
                <button
                  type="submit"
                  className="w-full h-14 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold text-lg rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/50 transform hover:-translate-y-1 transition-all duration-300"
                >
                  Create Account
                </button>
              )}

              {/* Login Link */}
              <div className="pt-6 border-t border-slate-700/50 text-center">
                <p className="text-slate-400">
                  Already have an account?{" "}
                  <Link 
                    to="/login" 
                    className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
                  >
                    Login Now
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
