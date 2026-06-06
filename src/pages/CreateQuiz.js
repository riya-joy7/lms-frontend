import { useEffect, useState } from "react";
import API from "../services/api";

function CreateQuiz() {

  const [courses, setCourses] = useState([]);
  const [courseId, setCourseId] = useState("");
  const [title, setTitle] = useState("");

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

  const createQuiz = async () => {

    try {

      await API.post("/quizzes", {
        course_id: courseId,
        title
      });

      alert("Quiz Created");

      setTitle("");
      setCourseId("");

    } catch (err) {

      console.log(err);

      alert("Failed");
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          Create Quiz
        </h1>

        <select
          className="w-full border p-3 mb-4 rounded"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
        >

          <option value="">
            Select Course
          </option>

          {courses.map((course) => (

            <option key={course.id} value={course.id}>
              {course.title}
            </option>

          ))}

        </select>

        <input
          type="text"
          placeholder="Quiz Title"
          className="w-full border p-3 mb-4 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          onClick={createQuiz}
          className="w-full bg-blue-500 text-white py-3 rounded"
        >
          Create Quiz
        </button>

      </div>

    </div>
  );
}

export default CreateQuiz;