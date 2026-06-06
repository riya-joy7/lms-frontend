import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function InstructorQuiz() {

  const [quizzes, setQuizzes] = useState([]);
  const [title, setTitle] = useState("");
  const [courseId, setCourseId] = useState("");

  const navigate = useNavigate();

  // ======================
  // FETCH QUIZZES
  // ======================
  const fetchQuizzes = async () => {
    try {
      const res = await API.get("/quizzes");
      setQuizzes(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  // ======================
  // CREATE QUIZ
  // ======================
  const createQuiz = async () => {
    try {
      await API.post("/quiz", {
        course_id: courseId,
        title: title
      });

      setTitle("");
      setCourseId("");

      fetchQuizzes();
      alert("Quiz created");
    } catch (err) {
      console.log(err);
      alert("Failed to create quiz");
    }
  };

  // ======================
  // DELETE QUIZ
  // ======================
  const deleteQuiz = async (id) => {
    try {
      await API.delete(`/quizzes/${id}`);
      fetchQuizzes();
    } catch (err) {
      console.log(err);
    }
  };

  // ======================
  // EDIT QUIZ (simple prompt)
  // ======================
  const editQuiz = async (quiz) => {
    const newTitle = prompt("Enter new quiz title", quiz.title);

    if (!newTitle) return;

    try {
      await API.put(`/quizzes/${quiz.id}`, {
        title: newTitle
      });

      fetchQuizzes();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Instructor Quiz Panel
      </h1>

      {/* CREATE QUIZ */}
      <div className="bg-white p-4 rounded mb-6">
        <input
          type="text"
          placeholder="Course ID"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          className="border p-2 mr-2"
        />

        <input
          type="text"
          placeholder="Quiz Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 mr-2"
        />

        <button
          onClick={createQuiz}
          className="bg-blue-500 text-white px-4 py-2"
        >
          Create Quiz
        </button>
      </div>

      {/* QUIZ LIST */}
      <div className="space-y-4">

        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-white p-4 rounded shadow"
          >

            <h2 className="text-xl font-bold">
              {quiz.title}
            </h2>

            <p className="text-gray-500">
              Course ID: {quiz.course_id}
            </p>

            <div className="mt-3 space-x-2">

              <button
                onClick={() =>
                  navigate(`/quiz/${quiz.id}/questions/manage`)
                }
                className="bg-green-500 text-white px-3 py-1"
              >
                Manage Questions
              </button>

              <button
                onClick={() => editQuiz(quiz)}
                className="bg-yellow-500 text-white px-3 py-1"
              >
                Edit
              </button>

              <button
                onClick={() => deleteQuiz(quiz.id)}
                className="bg-red-500 text-white px-3 py-1"
              >
                Delete
              </button>

              <button
                onClick={() =>
                  navigate(`/quiz/${quiz.id}`)
                }
                className="bg-indigo-500 text-white px-3 py-1"
              >
                Preview
              </button>
              <button onClick={() => navigate(`/quiz/${quiz.id}/results`)}
                className="bg-purple-500 text-white px-4 py-2 rounded ml-2">
                Analytics
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default InstructorQuiz;