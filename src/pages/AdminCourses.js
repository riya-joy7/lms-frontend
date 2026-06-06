import { useEffect, useState } from "react";
import API from "../services/api";

function AdminCourses() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {

    try {

      const res = await API.get("/admin/courses");

      setCourses(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const deleteCourse = async (id) => {

    try {

      await API.delete(`/admin/courses/${id}`);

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
        All Courses
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {courses.map((course) => (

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

            <p className="mb-2">
              Instructor: {course.user?.name}
            </p>

            <button
              onClick={() => deleteCourse(course.id)}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Delete Course
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AdminCourses;