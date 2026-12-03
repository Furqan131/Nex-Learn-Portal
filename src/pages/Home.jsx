import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Users, Award } from "lucide-react";
import CourseCard from "../components/CourseCard";

export default function Home({ courses, savedIds, enrolledIds, onToggleSave }) {
  const featuredCourses = courses.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-linear-to-br from-indigo-600 via-indigo-700 to-slate-900 text-white py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/30 text-indigo-100 text-xs font-semibold uppercase tracking-wider mb-4">
            Interactive Student Course Portal
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6 max-w-3xl mx-auto">
            Build Real-World Tech Skills at Your Own Pace
          </h1>
          <p className="text-indigo-100 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Explore structured courses in web development, UI/UX design, computer science, and AI. Bookmark favorites and enroll in seconds.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center gap-2 bg-white text-indigo-700 font-semibold px-6 py-3 rounded-lg hover:bg-indigo-50 transition-colors"
            >
              Browse All Courses
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center gap-2 bg-indigo-500/30 border border-indigo-300/40 text-white font-semibold px-6 py-3 rounded-lg hover:bg-indigo-500/40 transition-colors"
            >
              Go to My Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Metrics */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{courses.length} Courses</p>
              <p className="text-sm text-slate-500">Hands-on curriculum</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">7,700+ Learners</p>
              <p className="text-sm text-slate-500">Active student community</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">100% Free</p>
              <p className="text-sm text-slate-500">Instant browser enrollment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured Courses</h2>
            <p className="text-sm text-slate-500">Most popular tracks this semester</p>
          </div>
          <Link
            to="/courses"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isSaved={savedIds.includes(course.id)}
              isEnrolled={enrolledIds.includes(course.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      </section>
    </div>
  );
}