import { Link } from "react-router-dom";
import { Trash2, Bookmark, BookOpen, CheckCircle2, ArrowRight } from "lucide-react";

export default function Dashboard({
  courses,
  enrollments,
  savedIds,
  onUnenroll,
  onToggleSave,
}) {
  const enrolledCourses = courses.filter((c) =>
    enrollments.some((e) => e.courseId === c.id)
  );
  const savedCourses = courses.filter((c) => savedIds.includes(c.id));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Student Dashboard</h1>
        <p className="text-slate-600 mt-1">
          Track your active enrolments and manage your saved courses.
        </p>
      </div>

      {/* Active Enrolments Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            Enrolled Courses ({enrolledCourses.length})
          </h2>
        </div>

        {enrolledCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {enrolledCourses.map((course) => {
              const record = enrollments.find((e) => e.courseId === course.id);
              return (
                <div
                  key={course.id}
                  className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                      <span className="font-semibold text-indigo-600">
                        {course.category}
                      </span>
                      <span>Enrolled on {record?.enrolledDate}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Student: <strong>{record?.studentName}</strong> ({record?.studyGoal})
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <Link
                      to={`/courses/${course.id}`}
                      className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
                    >
                      Open Syllabus <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => onUnenroll(course.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 px-2.5 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Drop Course
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="font-semibold text-slate-800">No active enrolments yet</p>
            <p className="text-sm text-slate-500 mt-1 mb-4">
              Browse the catalog and complete an enrolment form to see your courses here.
            </p>
            <Link
              to="/courses"
              className="inline-block px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700"
            >
              Explore Courses
            </Link>
          </div>
        )}
      </section>

      {/* Saved / Bookmarked Courses Section */}
      <section>
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
          <Bookmark className="w-5 h-5 text-indigo-600" />
          Saved Wishlist ({savedCourses.length})
        </h2>

        {savedCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-3"
              >
                <div>
                  <Link
                    to={`/courses/${course.id}`}
                    className="font-bold text-slate-900 hover:text-indigo-600 text-sm line-clamp-1"
                  >
                    {course.title}
                  </Link>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {course.duration} · {course.level}
                  </p>
                </div>
                <button
                  onClick={() => onToggleSave(course.id)}
                  className="text-xs font-semibold text-slate-500 hover:text-red-600 px-2 py-1 rounded hover:bg-slate-100"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 bg-white p-6 rounded-xl border border-slate-200">
            You haven&apos;t bookmarked any courses yet. Click the bookmark icon on any course card to save it for later.
          </p>
        )}
      </section>
    </div>
  );
}