import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock,
  Star,
  Users,
  BookOpen,
} from "lucide-react";

export default function CourseDetails({
  courses,
  savedIds,
  enrolledIds,
  onToggleSave,
  onEnrollStudent,
}) {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id);

  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studyGoal, setStudyGoal] = useState("Career Advancement");
  const [formError, setFormError] = useState("");
  const [justEnrolled, setJustEnrolled] = useState(false);

  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Course Not Found</h2>
        <p className="text-slate-600 mt-2 mb-6">
          The course ID you requested does not exist in our catalog.
        </p>
        <Link
          to="/courses"
          className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg font-semibold"
        >
          Back to Catalog
        </Link>
      </div>
    );
  }

  const isSaved = savedIds.includes(course.id);
  const isEnrolled = enrolledIds.includes(course.id);

  const handleEnrolSubmit = (e) => {
    e.preventDefault();
    if (!studentName.trim() || !studentEmail.trim() || !studentEmail.includes("@")) {
      setFormError("Please enter your full name and a valid email address.");
      return;
    }

    setFormError("");
    onEnrollStudent(course.id, {
      studentName: studentName.trim(),
      studentEmail: studentEmail.trim(),
      studyGoal,
      enrolledDate: new Date().toLocaleDateString(),
    });
    setJustEnrolled(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        to="/courses"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Courses
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Course Info & Syllabus */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">
                  {course.category} · {course.level}
                </span>
                <button
                  onClick={() => onToggleSave(course.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    isSaved
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5 fill-current" />
                  {isSaved ? "Saved to Wishlist" : "Save Course"}
                </button>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                {course.title}
              </h1>
              <p className="text-slate-600 leading-relaxed mb-6">
                {course.description}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-sm">
                <div className="flex items-center gap-2 text-slate-700">
                  <Clock className="w-4 h-4 text-indigo-600" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Users className="w-4 h-4 text-indigo-600" />
                  <span>{course.students.toLocaleString()} Students</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Star className="w-4 h-4 text-amber-500 fill-current" />
                  <span>{course.rating} / 5.0</span>
                </div>
              </div>
            </div>
          </div>

          {/* Syllabus Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Course Syllabus
            </h2>
            <ul className="space-y-3">
              {course.syllabus.map((module, index) => (
                <li
                  key={index}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-100 text-sm text-slate-700 font-medium"
                >
                  {module}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Interactive Enrolment Form */}
        <div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold text-slate-900 mb-1">
              Course Enrolment
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              Instructor: <strong>{course.instructor}</strong>
            </p>

            {isEnrolled ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-3">
                <div className="flex items-center gap-2 font-bold text-emerald-700">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>{justEnrolled ? "Enrolment Confirmed!" : "Already Enrolled"}</span>
                </div>
                <p className="text-sm text-emerald-800">
                  You have full access to <strong>{course.title}</strong>. Manage your active courses in your dashboard.
                </p>
                <Link
                  to="/dashboard"
                  className="block w-full text-center py-2.5 bg-emerald-600 text-white text-sm font-semibold rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  Go to My Dashboard
                </Link>
              </div>
            ) : (
              <form onSubmit={handleEnrolSubmit} className="space-y-4">
                {formError && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    {formError}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Student Full Name *
                  </label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g., Alex Morgan"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    University / Personal Email *
                  </label>
                  <input
                    type="email"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    placeholder="e.g., alex@university.edu"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Primary Learning Goal
                  </label>
                  <select
                    value={studyGoal}
                    onChange={(e) => setStudyGoal(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Career Advancement">Career Advancement</option>
                    <option value="Academic Credit">Academic Credit</option>
                    <option value="Personal Project">Personal Project</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors cursor-pointer"
                >
                  Complete Enrolment
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}