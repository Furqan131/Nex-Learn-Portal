import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { coursesData } from "./data/coursesData";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Enrolment from "./pages/Enrolment";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

export default function App() {
  const [savedIds, setSavedIds] = useState(["fs-101"]);
  const [enrollments, setEnrollments] = useState([]);

  const handleToggleSave = (courseId) => {
    setSavedIds((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId]
    );
  };

  const handleEnrollStudent = (courseId, studentInfo) => {
    setEnrollments((prev) => {
      if (prev.some((item) => item.courseId === courseId)) return prev;
      return [...prev, { courseId, ...studentInfo }];
    });
  };

  const handleUnenroll = (courseId) => {
    setEnrollments((prev) => prev.filter((item) => item.courseId !== courseId));
  };

  const enrolledIds = enrollments.map((e) => e.courseId);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar enrolledCount={enrollments.length} savedCount={savedIds.length} />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  courses={coursesData}
                  savedIds={savedIds}
                  enrolledIds={enrolledIds}
                  onToggleSave={handleToggleSave}
                />
              }
            />
            <Route
              path="/courses"
              element={
                <Courses
                  courses={coursesData}
                  savedIds={savedIds}
                  enrolledIds={enrolledIds}
                  onToggleSave={handleToggleSave}
                />
              }
            />
            <Route
              path="/courses/:id"
              element={
                <CourseDetails
                  courses={coursesData}
                  savedIds={savedIds}
                  enrolledIds={enrolledIds}
                  onToggleSave={handleToggleSave}
                  onEnrollStudent={handleEnrollStudent}
                />
              }
            />
            <Route
              path="/enrol"
              element={
                <Enrolment
                  courses={coursesData}
                  enrolledIds={enrolledIds}
                  onEnrollStudent={handleEnrollStudent}
                />
              }
            />
            <Route
              path="/dashboard"
              element={
                <Dashboard
                  courses={coursesData}
                  enrollments={enrollments}
                  savedIds={savedIds}
                  onUnenroll={handleUnenroll}
                  onToggleSave={handleToggleSave}
                />
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}