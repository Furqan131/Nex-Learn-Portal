import { Link } from "react-router-dom";
import { Bookmark, Clock, Star, CheckCircle2, ArrowRight } from "lucide-react";

export default function CourseCard({
  course,
  isSaved,
  isEnrolled,
  onToggleSave,
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="relative h-44 overflow-hidden bg-slate-100">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-md text-xs font-semibold text-indigo-700">
          {course.category}
        </span>
        <button
          onClick={() => onToggleSave(course.id)}
          title={isSaved ? "Remove from Saved" : "Save Course"}
          className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
            isSaved
              ? "bg-indigo-600 text-white"
              : "bg-white/90 text-slate-700 hover:bg-white"
          }`}
        >
          <Bookmark className="w-4 h-4 fill-current" />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
          <span className="font-medium text-slate-700">{course.level}</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1 text-amber-600 font-semibold">
            <Star className="w-3.5 h-3.5 fill-current" />
            {course.rating}
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-1">
          {course.title}
        </h3>
        <p className="text-sm text-slate-600 mb-4 line-clamp-2 flex-1">
          {course.description}
        </p>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">By {course.instructor}</span>
          {isEnrolled ? (
            <Link
              to={`/courses/${course.id}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
            >
              <CheckCircle2 className="w-4 h-4" />
              Enrolled
            </Link>
          ) : (
            <Link
              to={`/courses/${course.id}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              View Details
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}