import { useEffect, useState } from "react";
import API from "../services/api";
import { useParams } from "react-router-dom";

function AssignmentSubmissions() {

  const { id } = useParams();

  const [submissions, setSubmissions] = useState([]);
  const [assignmentTitle, setAssignmentTitle] = useState("");
 
  const [loading, setLoading] = useState(true);


  const [marks, setMarks] = useState({});

const [feedback, setFeedback] = useState({});
  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {

  try {

    const res = await API.get(
      `/assignment/${id}/submissions`
    );

    setAssignmentTitle(
      res.data.assignment_title
    );

    setSubmissions(
      res.data.submissions
    );

  } catch (err) {

    console.log(err);
    } finally {

  setLoading(false);
  }
};
const evaluateSubmission = async (submissionId) => {

  try {

    await API.post(
      `/submission/${submissionId}/evaluate`,
      {
        marks: marks[submissionId],
        feedback: feedback[submissionId]
      }
    );

    alert("Evaluation saved");

    fetchSubmissions();

  } catch (err) {

    console.log(err);

    alert("Evaluation failed");
  }
};

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-4xl mx-auto">

       <h1 className="text-3xl font-bold mb-2">
  Assignment Submissions
</h1>

<h2 className="text-xl text-gray-600 mb-6">
  {assignmentTitle}
</h2>

        {loading ? (

  <p>Loading submissions...</p>

) : submissions.length === 0 ? (

  <p>No submissions yet</p>

) : null}

        {submissions.map((submission) => (

          <div
            key={submission.id}
            className="bg-white p-6 rounded-xl shadow mb-4"
          >

            <h2 className="text-2xl font-bold mb-3">
              {submission.user?.name}
            </h2>

            <a
              href={`http://127.0.0.1:8000/storage/${submission.file}`}
              target="_blank"
              rel="noreferrer"
              className="bg-blue-500 text-white px-4 py-2 rounded inline-block"
            >
              Download Submission
            </a>

           
        {submission.evaluated ? (

  <div className="mt-4 bg-green-100 p-4 rounded">

    <p className="font-bold text-green-700">
      Evaluated
    </p>

    <p className="mt-2">
      <strong>Marks:</strong> {submission.marks}
    </p>

    <p className="mt-2">
      <strong>Feedback:</strong> {submission.feedback}
    </p>

  </div>

) : (

  <div className="mt-4">

    <input
      type="number"
      placeholder="Marks"
      value={marks[submission.id] || ""}
      onChange={(e) =>
        setMarks({
          ...marks,
          [submission.id]: e.target.value
        })
      }
      className="border p-2 rounded w-full mb-3"
    />

    <textarea
      placeholder="Feedback"
      value={feedback[submission.id] || ""}
      onChange={(e) =>
        setFeedback({
          ...feedback,
          [submission.id]: e.target.value
        })
      }
      className="border p-2 rounded w-full mb-3"
    />

    <button
      onClick={() =>
        evaluateSubmission(submission.id)
      }
      className="bg-green-500 text-white px-4 py-2 rounded"
    >
      Save Evaluation
    </button>

  </div>

)}

          </div>
          

        ))}

      </div>

    </div>
  );
}

export default AssignmentSubmissions;