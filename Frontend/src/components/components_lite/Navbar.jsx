import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { LogOut, User2, Menu, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { setUser } from "@/redux/authSlice";
import { USER_API_ENDPOINT } from "@/utils/data";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const logoutHandler = async () => {
    try {
      const res = await axios.post(`${USER_API_ENDPOINT}/logout`, {
        withCredentials: true,
      });
      if (res && res.data && res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      } else {
        console.error("Error logging out:", res.data);
      }
    } catch (error) {
      console.error("Axios error:", error);
      if (error.response) {
        console.error("Error response:", error.response.data);
      }
      toast.error("Error logging out. Please try again.");
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="bg-gradient-to-r from-slate-900 to-blue-900/80 backdrop-blur-md border-b border-blue-500/20 shadow-lg sticky top-0 z-50">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4 sm:px-6 lg:px-8">
        
        {/* Logo - Responsive */}
        <div className="flex-shrink-0">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-xl font-bold text-white">N</span>
            </div>
            <h1 className="text-xl md:text-2xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-blue-500 bg-clip-text text-transparent">
              Next <span className="text-transparent bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text">Hire</span>
            </h1>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex font-semibold items-center gap-6 text-slate-300">
            {user && user.role === "Recruiter" ? (
              <>
                <li>
                  <Link to={"/admin/companies"} className="hover:text-blue-400 transition-colors px-3 py-2 rounded-lg hover:bg-blue-500/10">Companies</Link>
                </li>
                <li>
                  <Link to={"/admin/jobs"} className="hover:text-blue-400 transition-colors px-3 py-2 rounded-lg hover:bg-blue-500/10">Jobs</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to={"/Home"} className="hover:text-blue-400 transition-colors px-3 py-2 rounded-lg hover:bg-blue-500/10">Home</Link>
                </li>
                <li>
                  <Link to={"/Browse"} className="hover:text-blue-400 transition-colors px-3 py-2 rounded-lg hover:bg-blue-500/10">Browse</Link>
                </li>
                <li>
                  <Link to={"/Jobs"} className="hover:text-blue-400 transition-colors px-3 py-2 rounded-lg hover:bg-blue-500/10">Jobs</Link>
                </li>
                <li>
                  <Link to={"/Creator"} className="hover:text-blue-400 transition-colors px-3 py-2 rounded-lg hover:bg-blue-500/10">About</Link>
                </li>
              </>
            )}
          </ul>

          {/* Auth Buttons - Desktop */}
          <div className="flex items-center gap-3">
            {!user ? (
              <>
                <Link to={"/login"}>
                  <Button variant="outline" className="border-blue-500 text-blue-300 hover:bg-blue-500/10 hover:text-blue-200 hover:border-blue-400 transition-all duration-200">Login</Button>
                </Link>
                <Link to={"/register"}>
                  <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold shadow-lg hover:shadow-xl hover:shadow-orange-500/25 transition-all duration-200">Register</Button>
                </Link>
              </>
            ) : (
              <Popover>
                <PopoverTrigger asChild>
                  <Button className="flex items-center gap-2 bg-blue-500/20 hover:bg-blue-500/30 border-blue-500/50 backdrop-blur-sm transition-all duration-200">
                    <Avatar className="w-9 h-9">
                      <AvatarImage
                        src={user?.profile?.profilePhoto}
                        alt="@profile"
                      />
                    </Avatar>
                    <span className="hidden lg:block font-semibold text-slate-200">{user.role}</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80 bg-slate-900/95 border-blue-500/20 backdrop-blur-xl p-0">
                  <div className="p-6 border-b border-blue-500/10">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage
                          src={user?.profile?.profilePhoto}
                          alt="@profile"
                        />
                      </Avatar>
                      <div>
                        <h3 className="font-bold text-white text-lg">{user?.fullname}</h3>
                        <p className="text-slate-400 text-sm capitalize">{user?.role}</p>
                        {user?.profile?.bio && (
                          <p className="text-xs text-slate-500 mt-1 truncate">{user?.profile?.bio}</p>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    {user && user.role === "Student" && (
                      <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-500/10 cursor-pointer mb-2 transition-all duration-200">
                        <User2 className="w-5 h-5 text-blue-400" />
                        <Link to={"/Profile"} className="text-slate-300 font-medium hover:text-blue-300">Profile</Link>
                      </div>
                    )}
                    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-500/10 cursor-pointer transition-all duration-200" onClick={logoutHandler}>
                      <LogOut className="w-5 h-5 text-red-400" />
                      <span className="text-slate-300 font-medium hover:text-red-300">Logout</span>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          {!user ? (
            <div className="flex items-center gap-2">
              <Link to={"/login"}>
                <Button size="sm" variant="outline" className="border-blue-500 text-blue-300">Login</Button>
              </Link>
              <Link to={"/register"}>
                <Button size="sm" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">Register</Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="w-10 h-10 bg-blue-500/20 hover:bg-blue-500/30">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={user?.profile?.profilePhoto} alt="@profile" />
                  </Avatar>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-72 bg-slate-900/95 border-blue-500/20 backdrop-blur-xl mx-4">
                {/* Same profile content as desktop */}
                <div className="p-4 border-b border-blue-500/10">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={user?.profile?.profilePhoto} alt="@profile" />
                    </Avatar>
                    <div>
                      <h3 className="font-bold text-white text-base">{user?.fullname}</h3>
                      <p className="text-slate-400 text-xs capitalize">{user?.role}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  {user && user.role === "Student" && (
                    <Link to={"/Profile"} className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-500/10 text-slate-300 hover:text-blue-300 transition-all">
                      <User2 className="w-4 h-4" /> Profile
                    </Link>
                  )}
                  <div onClick={logoutHandler} className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-500/10 cursor-pointer text-slate-300 hover:text-red-300 transition-all">
                    <LogOut className="w-4 h-4" /> Logout
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
          
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMobileMenu}
            className="ml-2 w-10 h-10 bg-blue-500/20 hover:bg-blue-500/30 border-blue-500/30"
          >
            <Menu className="w-6 h-6 text-blue-300" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-blue-500/20 shadow-2xl animate-in slide-in-from-top-4 duration-300">
          <div className="px-4 py-6 space-y-4 max-w-7xl mx-auto">
            <ul className="space-y-2 text-slate-300">
              {user && user.role === "Recruiter" ? (
                <>
                  <li><Link to={"/admin/companies"} className="block px-4 py-3 rounded-xl hover:bg-blue-500/10 hover:text-blue-300 font-medium transition-all" onClick={() => setMobileMenuOpen(false)}>Companies</Link></li>
                  <li><Link to={"/admin/jobs"} className="block px-4 py-3 rounded-xl hover:bg-blue-500/10 hover:text-blue-300 font-medium transition-all" onClick={() => setMobileMenuOpen(false)}>Jobs</Link></li>
                </>
              ) : (
                <>
                  <li><Link to={"/Home"} className="block px-4 py-3 rounded-xl hover:bg-blue-500/10 hover:text-blue-300 font-medium transition-all" onClick={() => setMobileMenuOpen(false)}>Home</Link></li>
                  <li><Link to={"/Browse"} className="block px-4 py-3 rounded-xl hover:bg-blue-500/10 hover:text-blue-300 font-medium transition-all" onClick={() => setMobileMenuOpen(false)}>Browse</Link></li>
                  <li><Link to={"/Jobs"} className="block px-4 py-3 rounded-xl hover:bg-blue-500/10 hover:text-blue-300 font-medium transition-all" onClick={() => setMobileMenuOpen(false)}>Jobs</Link></li>
                  <li><Link to={"/Creator"} className="block px-4 py-3 rounded-xl hover:bg-blue-500/10 hover:text-blue-300 font-medium transition-all" onClick={() => setMobileMenuOpen(false)}>About</Link></li>
                </>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
