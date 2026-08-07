import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Sparkles, LogOut, FileUp } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="bg-slate-800/80 border-b border-slate-700/60 px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-white">
          <Sparkles className="w-6 h-6 text-brand-500" />
          <span>Resume<span className="text-brand-500">AI</span></span>
        </Link>
        {user ? (
          <div className="flex items-center space-x-6">
            <Link to="/upload" className="flex items-center space-x-1 text-slate-300 hover:text-white">
              <FileUp className="w-4 h-4" /> <span>Upload</span>
            </Link>
            <button onClick={() => { logout(); navigate("/login"); }} className="text-rose-400 flex items-center space-x-1">
              <LogOut className="w-4 h-4" /> <span>Logout</span>
            </button>
          </div>
        ) : (
          <div className="flex space-x-4">
            <Link to="/login" className="text-slate-300 hover:text-white">Login</Link>
            <Link to="/register" className="bg-brand-600 px-4 py-2 rounded-lg text-white font-medium">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
