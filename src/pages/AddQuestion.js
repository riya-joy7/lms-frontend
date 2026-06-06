import { useEffect, useState } from "react";
import API from "../services/api";

function AddQuestion() {

  const [quizzes, setQuizzes] = useState([]);

  const [quizId, setQuizId] = useState("");

  const [question, setQuestion] = useState("");

  const [option1, setOption1] = useState("");
  const [option2, setOption2] = useState("");
  const [option3, setOption3] = useState("");
  const [option4, setOption4] = useState("");

  const [correctAnswer, setCorrectAnswer] = useState("");

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {

    try {

      const coursesRes = await API.get("/my-created-courses");

      let allQuizzes = [];

      for (const course of coursesRes.data) {

        const quizRes = await API.get(
          `/course/${course.id}/quizzes`
        );

        allQuizzes = [...allQuizzes, ...quizRes.data];
      }

      setQuizzes(allQuizzes);

    } catch (err) {
      console.log(err);
    }
  };

  const addQuestion = async () => {

    try {

      await API.post("/questions", {
        quiz_id: quizId,
        question,
        option1,
        option2,
        option3,
        option4,
        correct_answer: correctAnswer
      });

      alert("Question Added");

      setQuestion("");
      setOption1("");
      setOption2("");
      setOption3("");
      setOption4("");
      setCorrectAnswer("");

    } catch (err) {

      console.log(err);

      alert("Failed");
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          Add MCQ Question
        </h1>

        <select
          className="w-full border p-3 mb-4 rounded"
          value={quizId}
          onChange={(e) => setQuizId(e.target.value)}
        >

          <option value="">
            Select Quiz
          </option>

          {quizzes.map((quiz) => (

            <option key={quiz.id} value={quiz.id}>
              {quiz.title}
            </option>

          ))}

        </select>

        <textarea
          placeholder="Question"
          className="w-full border p-3 mb-4 rounded"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <input
          type="text"
          placeholder="Option 1"
          className="w-full border p-3 mb-4 rounded"
          value={option1}
          onChange={(e) => setOption1(e.target.value)}
        />

        <input
          type="text"
          placeholder="Option 2"
          className="w-full border p-3 mb-4 rounded"
          value={option2}
          onChange={(e) => setOption2(e.target.value)}
        />

        <input
          type="text"
          placeholder="Option 3"
          className="w-full border p-3 mb-4 rounded"
          value={option3}
          onChange={(e) => setOption3(e.target.value)}
        />

        <input
          type="text"
          placeholder="Option 4"
          className="w-full border p-3 mb-4 rounded"
          value={option4}
          onChange={(e) => setOption4(e.target.value)}
        />

        <input
          type="text"
          placeholder="Correct Answer"
          className="w-full border p-3 mb-4 rounded"
          value={correctAnswer}
          onChange={(e) => setCorrectAnswer(e.target.value)}
        />

        <button
          onClick={addQuestion}
          className="w-full bg-blue-500 text-white py-3 rounded"
        >
          Add Question
        </button>

      </div>

    </div>
  );
}

export default AddQuestion;