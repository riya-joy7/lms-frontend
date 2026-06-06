import { useEffect, useState } from "react";
import API from "../services/api";

function Instructor() {
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [progress, setProgress] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const res = await API.get("/instructor/courses");
    setCourses(res.data);
  };

  const viewStudents = async (courseId) => {
    const res = await API.get(`/instructor/course/${courseId}/students`);
    setStudents(res.data);
    setProgress([]);
  };

  const viewProgress = async (courseId) => {
    const res = await API.get(`/instructor/course/${courseId}/progress`);
    setProgress(res.data);
    setStudents([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">Instructor Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-white p-5 rounded-xl shadow-md">

            <h2 className="text-xl font-semibold">{course.title}</h2>
            <p className="text-gray-600 mb-4">{course.description}</p>

            <div className="flex gap-4">
              <button
                onClick={() => viewStudents(course.id)}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Students
              </button>

              <button
                onClick={() => viewProgress(course.id)}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Progress
              </button>
            </div>

          </div>
        ))}
      </div>

      {students.length > 0 && (
        <div className="bg-white p-5 rounded-xl shadow mb-6">
          <h2 className="text-xl font-bold mb-3">Students</h2>

          {students.map((s) => (
            <div key={s.id} className="border-b py-2">
              {s.name} ({s.email})
            </div>
          ))}
        </div>
      )}

      {progress.length > 0 && (
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-3">Progress</h2>

          {progress.map((p, index) => (
            <div key={index} className="border-b py-2">
              {p.student.name} - {p.progress}%
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Instructor;