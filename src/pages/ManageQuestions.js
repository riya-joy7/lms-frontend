import { useEffect, useState } from "react";
import API from "../services/api";
import { useParams } from "react-router-dom";

function ManageQuestions() {

  const { quizId } = useParams();

  const [questions, setQuestions] = useState([]);

  const [form, setForm] = useState({
    question: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    correct_answer: ""
  });

  const [editingQuestion, setEditingQuestion] = useState(null);

  const [editForm, setEditForm] = useState({
    question: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    correct_answer: ""
  });

  // =========================
  // FETCH QUESTIONS
  // =========================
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

  useEffect(() => {

    fetchQuestions();

  }, [quizId]);

  // =========================
  // HANDLE ADD FORM
  // =========================
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // =========================
  // ADD QUESTION
  // =========================
  const addQuestion = async () => {

    try {

      await API.post("/quiz/question", {

        quiz_id: quizId,

        question: form.question,
        option1: form.option1,
        option2: form.option2,
        option3: form.option3,
        option4: form.option4,
        correct_answer: form.correct_answer
      });

      alert("Question Added");

      setForm({
        question: "",
        option1: "",
        option2: "",
        option3: "",
        option4: "",
        correct_answer: ""
      });

      fetchQuestions();

    } catch (err) {

      console.log(err.response?.data || err.message);

      alert("Failed to add question");
    }
  };

  // =========================
  // DELETE QUESTION
  // =========================
  const deleteQuestion = async (id) => {

    try {

      await API.delete(`/questions/${id}`);

      fetchQuestions();

      alert("Question deleted");

    } catch (err) {

      console.log(err);

      alert("Delete failed");
    }
  };

  // =========================
  // START EDIT
  // =========================
  const startEdit = (question) => {

    setEditingQuestion(question.id);

    setEditForm({
      question: question.question,
      option1: question.option1,
      option2: question.option2,
      option3: question.option3,
      option4: question.option4,
      correct_answer: question.correct_answer
    });
  };

  // =========================
  // UPDATE QUESTION
  // =========================
  const updateQuestion = async () => {

    try {

      await API.put(
        `/questions/${editingQuestion}`,
        editForm
      );

      alert("Question updated");

      setEditingQuestion(null);

      fetchQuestions();

    } catch (err) {

      console.log(err);

      alert("Update failed");
    }
  };

  return (

    <div className="min-h-screen p-6 bg-gray-100">

      <h1 className="text-2xl font-bold mb-4">
        Manage Questions
      </h1>

      {/* ADD QUESTION FORM */}
      <div className="bg-white p-4 rounded mb-6">

        <input
          name="question"
          value={form.question}
          onChange={handleChange}
          placeholder="Question"
          className="border p-2 w-full mb-2"
        />

        <input
          name="option1"
          value={form.option1}
          onChange={handleChange}
          placeholder="Option 1"
          className="border p-2 w-full mb-2"
        />

        <input
          name="option2"
          value={form.option2}
          onChange={handleChange}
          placeholder="Option 2"
          className="border p-2 w-full mb-2"
        />

        <input
          name="option3"
          value={form.option3}
          onChange={handleChange}
          placeholder="Option 3"
          className="border p-2 w-full mb-2"
        />

        <input
          name="option4"
          value={form.option4}
          onChange={handleChange}
          placeholder="Option 4"
          className="border p-2 w-full mb-2"
        />

        {/* DROPDOWN */}
        <select
          name="correct_answer"
          value={form.correct_answer}
          onChange={handleChange}
          className="border p-2 w-full mb-4"
        >

          <option value="">
            Select Correct Answer
          </option>

          <option value={form.option1}>
            {form.option1 || "Option 1"}
          </option>

          <option value={form.option2}>
            {form.option2 || "Option 2"}
          </option>

          <option value={form.option3}>
            {form.option3 || "Option 3"}
          </option>

          <option value={form.option4}>
            {form.option4 || "Option 4"}
          </option>

        </select>

        <button
          onClick={addQuestion}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Question
        </button>

      </div>

      {/* QUESTION LIST */}
      <div>

        {questions.map((q) => (

          <div
            key={q.id}
            className="bg-white p-4 mb-4 rounded shadow"
          >

            <h3 className="font-bold text-lg mb-2">
              {q.question}
            </h3>

            <p>A: {q.option1}</p>
            <p>B: {q.option2}</p>
            <p>C: {q.option3}</p>
            <p>D: {q.option4}</p>

            <p className="text-green-600 mt-2">
              Correct: {q.correct_answer}
            </p>

            <div className="mt-4">

              <button
                onClick={() => startEdit(q)}
                className="bg-yellow-500 text-white px-3 py-1 mr-2 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteQuestion(q.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* EDIT FORM */}
      {editingQuestion && (

        <div className="bg-white p-6 rounded mt-6">

          <h2 className="text-2xl font-bold mb-4">
            Edit Question
          </h2>

          <input
            value={editForm.question}
            onChange={(e) =>
              setEditForm({
                ...editForm,
                question: e.target.value
              })
            }
            className="border p-2 w-full mb-2"
          />

          <input
            value={editForm.option1}
            onChange={(e) =>
              setEditForm({
                ...editForm,
                option1: e.target.value
              })
            }
            className="border p-2 w-full mb-2"
          />

          <input
            value={editForm.option2}
            onChange={(e) =>
              setEditForm({
                ...editForm,
                option2: e.target.value
              })
            }
            className="border p-2 w-full mb-2"
          />

          <input
            value={editForm.option3}
            onChange={(e) =>
              setEditForm({
                ...editForm,
                option3: e.target.value
              })
            }
            className="border p-2 w-full mb-2"
          />

          <input
            value={editForm.option4}
            onChange={(e) =>
              setEditForm({
                ...editForm,
                option4: e.target.value
              })
            }
            className="border p-2 w-full mb-2"
          />

          <select
            value={editForm.correct_answer}
            onChange={(e) =>
              setEditForm({
                ...editForm,
                correct_answer: e.target.value
              })
            }
            className="border p-2 w-full mb-4"
          >

            <option value="">
              Select Correct Answer
            </option>

            <option value={editForm.option1}>
              {editForm.option1}
            </option>

            <option value={editForm.option2}>
              {editForm.option2}
            </option>

            <option value={editForm.option3}>
              {editForm.option3}
            </option>

            <option value={editForm.option4}>
              {editForm.option4}
            </option>

          </select>

          <button
            onClick={updateQuestion}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Update Question
          </button>

        </div>

      )}

    </div>
  );
}

export default ManageQuestions;