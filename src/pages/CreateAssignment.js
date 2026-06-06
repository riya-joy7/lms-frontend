import { useEffect, useState } from "react";
import API from "../services/api";

function CreateAssignment() {

  const [courses, setCourses] = useState([]);

  const [courseId, setCourseId] = useState("");

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [deadline, setDeadline] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {

    try {

      const res = await API.get(
        "/my-created-courses"
      );

      setCourses(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const createAssignment = async () => {

    try {

      await API.post("/assignments", {
        course_id: courseId,
        title,
        description,
        deadline
      });

      alert("Assignment Created");

      setCourseId("");
      setTitle("");
      setDescription("");
      setDeadline("");

    } catch (err) {

      console.log(err);

      alert("Failed");
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          Create Assignment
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

            <option
              key={course.id}
              value={course.id}
            >
              {course.title}
            </option>

          ))}

        </select>

        <input
          type="text"
          placeholder="Assignment Title"
          className="w-full border p-3 mb-4 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          className="w-full border p-3 mb-4 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="date"
          className="w-full border p-3 mb-4 rounded"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />

        <button
          onClick={createAssignment}
          className="w-full bg-blue-500 text-white py-3 rounded"
        >
          Create Assignment
        </button>

      </div>

    </div>
  );
}

export default CreateAssignment;