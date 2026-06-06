import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function MyCourses() {

  const [courses, setCourses] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {

    try {

      const res = await API.get("/my-created-courses");

      setCourses(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const deleteCourse = async (id) => {

    try {

      await API.delete(`/courses/${id}`);

      alert("Course Deleted");

      fetchCourses();

    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        My Courses
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {Array.isArray(courses) &&
          courses.map((course) => (

            <div
              key={course.id}
              className="bg-white p-5 rounded-xl shadow"
            >

              {course.thumbnail && (

                <img
                  src={`http://127.0.0.1:8000/storage/${course.thumbnail}`}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded mb-4"
                />

              )}

              <h2 className="text-xl font-bold mb-2">
                {course.title}
              </h2>

              <p className="text-gray-600 mb-4">
                {course.description}
              </p>
              <div className="mb-4">
              <span
                className={`inline-block px-3 py-1 rounded text-white text-sm font-semibold ${
                  course.status === "published"
                    ? "bg-green-500"
                    : "bg-yellow-500"
                }`}
              >
                {course.status.charAt(0).toUpperCase() + course.status.slice(1)}
              </span>
            </div>

              <p className="mb-2">
                Level: {course.level}
              </p>

              <p className="mb-4">
                Duration: {course.duration} hrs
              </p>

              <button
                onClick={() => navigate(`/edit-course/${course.id}`)}
                className="bg-yellow-500 text-white px-4 py-2 rounded mr-2"
              >
                Edit
              </button>
              <button
                onClick={() => navigate(`/add-lesson/${course.id}`)}
                className="bg-green-500 text-white px-4 py-2 rounded mr-2"
              >
                Add Lesson
              </button>
                  <button
                onClick={() => navigate(`/instructor-course/${course.id}`)}
                className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
              >
                View Lessons
              </button>
              <button
                onClick={() => deleteCourse(course.id)}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Delete
              </button>

            </div>

          ))}

      </div>

    </div>
  );
}

export default MyCourses;