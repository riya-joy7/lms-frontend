import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function StudentMyCourses() {

  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {

    try {

      const res = await API.get("/my-enrolled-courses");

      setCourses(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        My Enrolled Courses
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

              <p className="mb-2">
                Level: {course.level}
              </p>

              <p>
                Duration: {course.duration} hrs
              </p>

              <button
  onClick={() => navigate(`/student-course/${course.id}`)}
  className="bg-blue-500 text-white px-4 py-2 rounded mt-4"
>
  Open Course
</button>

            </div>

          ))}

      </div>

    </div>
  );
}

export default StudentMyCourses;