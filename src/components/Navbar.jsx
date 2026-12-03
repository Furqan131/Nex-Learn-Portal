import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { BookOpen, Menu, X, GraduationCap } from "lucide-react";

export default function Navbar({ enrolledCount, savedCount }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-indigo-600 text-white"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
            <GraduationCap className="w-7 h-7" />
            <span>NexLearn</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/courses" className={navLinkClass}>
              Courses
            </NavLink>
            <NavLink to="/enrol" className={navLinkClass}>
              Enroll
            </NavLink>
            <NavLink to="/dashboard" className={navLinkClass}>
              My Dashboard
              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
                {enrolledCount}
              </span>
            </NavLink>
          </nav>

          {/* Saved Badge (Desktop) */}
          <div className="hidden md:flex items-center gap-3 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-full font-medium">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              Saved: {savedCount}
            </span>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-2 pb-4 space-y-1">
          <NavLink
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg text-base font-medium ${
                isActive ? "bg-indigo-600 text-white" : "text-slate-700 hover:bg-slate-100"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/courses"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg text-base font-medium ${
                isActive ? "bg-indigo-600 text-white" : "text-slate-700 hover:bg-slate-100"
              }`
            }
          >
            Courses
          </NavLink>
          <NavLink
            to="/enrol"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg text-base font-medium ${
                isActive ? "bg-indigo-600 text-white" : "text-slate-700 hover:bg-slate-100"
              }`
            }
          >
            Enrol
          </NavLink>
          <NavLink
            to="/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg text-base font-medium ${
                isActive ? "bg-indigo-600 text-white" : "text-slate-700 hover:bg-slate-100"
              }`
            }
          >
            My Dashboard ({enrolledCount} Enrolled · {savedCount} Saved)
          </NavLink>
        </div>
      )}
    </header>
  );
}