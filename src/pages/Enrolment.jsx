import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, GraduationCap } from "lucide-react";

export default function Enrolment({ courses, enrolledIds, onEnrollStudent }) {
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || "");
  const [studentName, setStudentName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studyGoal, setStudyGoal] = useState("Career Advancement");
  const [error, setError] = useState("");
  const [submittedCourse, setSubmittedCourse] = useState(null);

  const selectedCourse = courses.find((c) => c.id === selectedCourseId);
  const alreadyEnrolled = enrolledIds.includes(selectedCourseId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!studentName.trim() || !studentId.trim() || !studentEmail.includes("@")) {
      setError("Please fill in your full name, student ID, and a valid email address.");
      return;
    }
    if (alreadyEnrolled) {
      setError("You are already enrolled in this course.");
      return;
    }

    setError("");
    onEnrollStudent(selectedCourseId, {
      studentName: studentName.trim(),
      studentId: studentId.trim(),
      studentEmail: studentEmail.trim(),
      studyGoal,
      enrolledDate: new Date().toLocaleDateString(),
    });
    setSubmittedCourse(selectedCourse);
    setStudentName("");
    setStudentId("");
    setStudentEmail("");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Course Enrolment Form</h1>
        <p className="text-slate-600 mt-1">
          Select any available course below and register your semester enrolment.
        </p>
      </div>

      {submittedCourse && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start justify-between gap-4">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-emerald-800">Enrolment Successful!</p>
              <p className="text-sm text-emerald-700">
                You are now registered for <strong>{submittedCourse.title}</strong>.
              </p>
            </div>
          </div>
          <Link
            to="/dashboard"
            className="shrink-0 px-3 py-1.5 bg-emerald-600 text-white text-xs font-semibold rounded-lg hover:bg-emerald-700"
          >
            View Dashboard
          </Link>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-sm space-y-5"
      >
        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700 font-medium">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Select Course *
          </label>
          <select
            value={selectedCourseId}
            onChange={(e) => {
              setSelectedCourseId(e.target.value);
              setSubmittedCourse(null);
              setError("");
            }}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title} ({course.duration} · {course.level})
                {enrolledIds.includes(course.id) ? " — [Already Enrolled]" : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Student Full Name *
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g., Furqan Faisal"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Student ID *
            </label>
            <input
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="e.g., F24CSC022"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              value={studentEmail}
              onChange={(e) => setStudentEmail(e.target.value)}
              placeholder="student@university.edu"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Learning Objective
            </label>
            <select
              value={studyGoal}
              onChange={(e) => setStudyGoal(e.target.value)}
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Career Advancement">Career Advancement</option>
              <option value="Academic Credit">Academic Credit</option>
              <option value="Skill Upgrade">Skill Upgrade</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={alreadyEnrolled}
          className="w-full py-3 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <GraduationCap className="w-4 h-4" />
          {alreadyEnrolled ? "Already Enrolled in Selected Course" : "Submit Enrolment"}
        </button>
      </form>
    </div>
  );
}