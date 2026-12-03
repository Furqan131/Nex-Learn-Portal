import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 text-white font-bold text-lg">
          <GraduationCap className="w-6 h-6 text-indigo-400" />
          <span>NexLearn Portal</span>
        </div>
        <p className="text-sm text-center">
          Full Stack Development Assignment 03 · Built with React, React Router & Tailwind CSS
        </p>
        <div className="flex gap-4 text-sm">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <Link to="/courses" className="hover:text-white transition-colors">Courses</Link>
          <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
        </div>
      </div>
    </footer>
  );
}