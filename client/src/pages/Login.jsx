import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate("/upload");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto my-16 bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">Sign In</h2>
      {error && <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-3 rounded-lg text-sm mb-4">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white text-sm" required />
        <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white text-sm" required />
        <button type="submit" className="w-full bg-brand-600 hover:bg-brand-500 text-white py-3 rounded-lg font-medium">Log In</button>
      </form>
      <p className="text-xs text-slate-400 text-center mt-4">Need an account? <Link to="/register" className="text-brand-500">Register</Link></p>
    </div>
  );
}
