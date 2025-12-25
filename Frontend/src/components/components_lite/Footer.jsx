import React from "react";
import { Link } from "react-router-dom";
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Github, 
  Mail, 
  MapPin, 
  Phone 
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-slate-900 via-black to-blue-900/50 border-t-2 border-blue-500/30 backdrop-blur-xl">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/30">
                <span className="text-2xl font-black text-white">N</span>
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-blue-500 bg-clip-text text-transparent">
                  NextHire
                </h3>
                <p className="text-slate-400 text-sm lg:text-base mt-1">
                  #1 Job Hunting Platform
                </p>
              </div>
            </div>
            <p className="text-slate-400 text-base lg:text-lg leading-relaxed max-w-md">
              Connecting dream careers with top talent. Your success starts here.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/Home" className="flex items-center space-x-3 text-slate-400 hover:text-blue-400 hover:translate-x-2 transition-all duration-300 group">
                  <span className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-110 transition-transform" />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/Browse" className="flex items-center space-x-3 text-slate-400 hover:text-blue-400 hover:translate-x-2 transition-all duration-300 group">
                  <span className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-110 transition-transform" />
                  <span>Browse Jobs</span>
                </Link>
              </li>
              <li>
                <Link to="/Jobs" className="flex items-center space-x-3 text-slate-400 hover:text-blue-400 hover:translate-x-2 transition-all duration-300 group">
                  <span className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-110 transition-transform" />
                  <span>All Jobs</span>
                </Link>
              </li>
              <li>
                <Link to="/Creator" className="flex items-center space-x-3 text-slate-400 hover:text-blue-400 hover:translate-x-2 transition-all duration-300 group">
                  <span className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-110 transition-transform" />
                  <span>About Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/PrivacyPolicy" className="flex items-center space-x-3 text-slate-400 hover:text-purple-400 hover:translate-x-2 transition-all duration-300 group">
                  <span className="w-2 h-2 bg-purple-500 rounded-full group-hover:scale-110 transition-transform" />
                  <span>Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link to="/TermsofService" className="flex items-center space-x-3 text-slate-400 hover:text-purple-400 hover:translate-x-2 transition-all duration-300 group">
                  <span className="w-2 h-2 bg-purple-500 rounded-full group-hover:scale-110 transition-transform" />
                  <span>Terms of Service</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="flex items-center space-x-3 text-slate-400 hover:text-purple-400 hover:translate-x-2 transition-all duration-300 group">
                  <span className="w-2 h-2 bg-purple-500 rounded-full group-hover:scale-110 transition-transform" />
                  <span>Contact Us</span>
                </Link>
              </li>
              <li>
                <Link to="/careers" className="flex items-center space-x-3 text-slate-400 hover:text-purple-400 hover:translate-x-2 transition-all duration-300 group">
                  <span className="w-2 h-2 bg-purple-500 rounded-full group-hover:scale-110 transition-transform" />
                  <span>Careers</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
              Stay Connected
            </h4>
            
            {/* Contact Info */}
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3 text-slate-400 hover:text-emerald-400 transition-all duration-300 group">
                <MapPin className="w-5 h-5" />
                <span>Nagpur, Maharashtra</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-400 hover:text-emerald-400 transition-all duration-300 group">
                <Phone className="w-5 h-5" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-400 hover:text-emerald-400 transition-all duration-300 group">
                <Mail className="w-5 h-5" />
                <span>hello@jobportal.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 pt-2">
              <a href="https://facebook.com" className="w-12 h-12 bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/30 rounded-2xl flex items-center justify-center text-blue-400 hover:text-blue-300 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-blue-500/30">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" className="w-12 h-12 bg-blue-500/20 hover:bg-blue-500/40 border border-blue-400/30 rounded-2xl flex items-center justify-center text-blue-400 hover:text-blue-300 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-blue-400/30">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" className="w-12 h-12 bg-blue-700/20 hover:bg-blue-700/40 border border-blue-600/30 rounded-2xl flex items-center justify-center text-blue-400 hover:text-blue-300 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-blue-600/30">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com/ankitpathak62" className="w-12 h-12 bg-slate-700/40 hover:bg-slate-700/60 border border-slate-600/30 rounded-2xl flex items-center justify-center text-slate-300 hover:text-white hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-slate-500/30">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-blue-500/20 bg-black/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="text-slate-400">
              <p className="font-semibold text-lg">
                © {new Date().getFullYear()} <span className="text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">Sunfire Sensei</span>. All rights reserved.
              </p>
            </div>
            <div className="text-sm text-slate-500">
              Powered by{' '}
              <a 
                href="https://github.com/ankitpathak62" 
                className="font-semibold text-blue-400 hover:text-blue-300 hover:underline transition-all duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ankit Pathak
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
