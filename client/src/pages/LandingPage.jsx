import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center text-center px-4">
      <div className="inline-flex items-center space-x-2 bg-brand-500/10 border border-brand-500/30 px-4 py-1.5 rounded-full text-brand-500 text-sm mb-6">
        <Sparkles className="w-4 h-4" />
        <span>LangGraph & Gemini Powered AI Career Platform</span>
      </div>
      <h1 className="text-5xl font-extrabold text-white max-w-3xl leading-tight">
        Optimize Your Resume with <span className="text-brand-500">Autonomous AI Agents</span>
      </h1>
      <p className="text-slate-400 text-lg max-w-xl mt-4">
        Get instant ATS feedback, target job matching metrics, and AI career recommendations.
      </p>
      <Link to="/register" className="mt-8 bg-brand-600 hover:bg-brand-500 text-white px-8 py-3.5 rounded-xl font-semibold flex items-center space-x-2">
        <span>Get Started</span> <ArrowRight className="w-5 h-5" />
      </Link>
    </div>
  );
}
