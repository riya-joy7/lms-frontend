import { useEffect, useState } from "react";
import API from "../services/api";
import { useParams } from "react-router-dom";

function StudentQuiz() {

  const { quizId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {

    try {

      const res = await API.get(
        `/quiz/${quizId}/questions`
      );

      setQuestions(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const selectAnswer = (questionId, answer) => {

    setAnswers({
      ...answers,
      [questionId]: answer
    });
  };

  const submitQuiz = async () => {

  try {

    const res = await API.post(
      `/quiz/${quizId}/submit`,
      { answers }
    );

    setResult(res.data);

    setSubmitted(true);

  } catch (err) {

    console.log(err);

    alert("Submission Failed");
  }
};
  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Quiz
        </h1>

        {questions.map((question, index) => (

          <div
            key={question.id}
            className="bg-white p-6 rounded-xl shadow mb-6"
          >

            <h2 className="text-xl font-bold mb-4">
              {index + 1}. {question.question}
            </h2>

            {[
  question.option1,
  question.option2,
  question.option3,
  question.option4

].map((option, i) => {

  const isCorrect =
    option === question.correct_answer;

  const isSelected =
    answers[question.id] === option;

  return (

    <label
      key={i}
      className={`block mb-3 p-2 rounded border

      ${submitted && isCorrect
        ? "bg-green-100 border-green-500"

        : submitted &&
          isSelected &&
          !isCorrect

        ? "bg-red-100 border-red-500"

        : ""
      }`}
    >

      <input
        type="radio"
        name={`question-${question.id}`}
        value={option}
        checked={isSelected}
        disabled={submitted}
        onChange={() =>
          selectAnswer(question.id, option)
        }
        className="mr-2"
      />

      {option}

      {submitted && isCorrect && (
        <span className="text-green-600 ml-2 font-bold">
          ✔ Correct Answer
        </span>
      )}

      {submitted &&
        isSelected &&
        !isCorrect && (

        <span className="text-red-600 ml-2 font-bold">
          ✘ Your Answer
        </span>

      )}

    </label>
  );
})}

          </div>

        ))}

        <button
          onClick={submitQuiz}
          className="bg-blue-500 text-white px-6 py-3 rounded"
        >
          Submit Quiz
        </button>

        {result && (

          <div className="bg-green-100 p-6 rounded-xl mt-6">

            <h2 className="text-2xl font-bold mb-2">
              Quiz Result
            </h2>

            <p className="text-xl">
              Score: {result.score} / {result.total}
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default StudentQuiz;