import React, { useEffect, useState } from "react";
import Navbar from "../components_lite/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Navigate, useNavigate } from "react-router-dom";
import { RadioGroup } from "../ui/radio-group";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { USER_API_ENDPOINT } from "@/utils/data.js";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "", 
    role: "",
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, user } = useSelector((store) => store.auth);
  
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  
  const ChangeFilehandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      dispatch(setLoading(true)); // Start loading
      const res = await axios.post(`${USER_API_ENDPOINT}/login`, input, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error("Login failed");
    } finally {
      dispatch(setLoading(false)); // End loading
    }
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-blue-900">
      <Navbar />
      <div className="flex items-center justify-center max-w-7xl mx-auto py-20 px-4">
        <form
          onSubmit={submitHandler}
          className="w-full max-w-md bg-black/80 backdrop-blur-xl border border-blue-500/30 rounded-3xl p-10 shadow-2xl shadow-blue-500/20 hover:shadow-blue-500/40 transition-all duration-500"
        >
          <h1 className="font-bold text-4xl mb-8 text-center bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent drop-shadow-lg">
            Login
          </h1>
          
          <div className="space-y-6">
            <div className="my-2">
              <Label className="text-blue-300 font-semibold text-lg block mb-2">Email</Label>
              <Input
                type="email"
                value={input.email}
                name="email"
                onChange={changeEventHandler}
                placeholder="johndoe@gmail.com"
                className="h-14 bg-gray-900/70 border-2 border-gray-700 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 focus:ring-2 transition-all duration-300 text-lg rounded-2xl"
              />
            </div>
            
            <div className="my-2">
              <Label className="text-blue-300 font-semibold text-lg block mb-2">Password</Label>
              <Input
                type="password"
                value={input.password}
                name="password"
                onChange={changeEventHandler}
                placeholder="********"
                className="h-14 bg-gray-900/70 border-2 border-gray-700 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 focus:ring-2 transition-all duration-300 text-lg rounded-2xl"
              />
            </div>

            <div className="flex items-center justify-center bg-gray-900/50 p-6 rounded-2xl border-2 border-blue-500/20">
              <RadioGroup className="flex items-center gap-8">
                <div className="flex items-center space-x-3 group cursor-pointer hover:scale-105 transition-all duration-200">
                  <Input
                    type="radio"
                    name="role"
                    value="Student"
                    checked={input.role === "Student"}
                    onChange={changeEventHandler}
                    className="w-6 h-6 cursor-pointer accent-blue-500 bg-gray-800 border-blue-500/50"
                  />
                  <Label className="text-xl font-bold text-blue-300 group-hover:text-blue-200 transition-colors">Student</Label>
                </div>
                <div className="flex items-center space-x-3 group cursor-pointer hover:scale-105 transition-all duration-200">
                  <Input
                    type="radio"
                    name="role"
                    value="Recruiter"
                    checked={input.role === "Recruiter"}
                    onChange={changeEventHandler}
                    className="w-6 h-6 cursor-pointer accent-blue-500 bg-gray-800 border-blue-500/50"
                  />
                  <Label className="text-xl font-bold text-blue-300 group-hover:text-blue-200 transition-colors">Recruiter</Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center my-10">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <button
              type="submit"
              className="w-full py-4 my-8 text-xl font-bold text-white flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 rounded-2xl shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transform hover:-translate-y-1 transition-all duration-300 border-2 border-blue-500/50"
            >
              Login
            </button>
          )}

          <div className="text-center">
            <p className="text-gray-400 text-lg my-4">
              Create new Account{" "}
              <Link to="/register" className="text-blue-400 hover:text-blue-300 font-bold text-xl transition-all duration-200 inline-flex items-center space-x-2 group">
                <span>Register</span>
                <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
