import { useEffect, useState } from "react";
import API from "../services/api";
import { useParams, useNavigate } from "react-router-dom";

function StudentCourseDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [lessons, setLessons] = useState([]);

  const [quizzes, setQuizzes] = useState([]);

  const [assignments, setAssignments] = useState([]);

  const [completedLessons, setCompletedLessons] = useState([]);

  const [completedQuizzes, setCompletedQuizzes] = useState([]);

  const [submittedAssignments, setSubmittedAssignments] = useState([]);

  const [selectedFile, setSelectedFile] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);

  

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData = async () => {

    try {

      
      const lessonRes = await API.get(
        `/courses/${id}/lessons`
      );

      setLessons(lessonRes.data);
      

      
      const completedRes = await API.get(
        `/course/${id}/completed-lessons`
      );

      const completedIds = completedRes.data.map(
        (item) => item.lesson_id
      );

      setCompletedLessons(completedIds);

      if (lessonRes.data.length > 0) {

  const nextLesson = lessonRes.data.find(
    lesson => !completedIds.includes(lesson.id)
  );

  if (nextLesson) {
    setCurrentLesson(nextLesson);
  } else {
    setCurrentLesson(lessonRes.data[0]);
  }
}
      const quizRes = await API.get(
        `/course/${id}/quizzes`
      );

      setQuizzes(quizRes.data);

      
      const resultRes = await API.get(
        `/course/${id}/quiz-results`
      );

      setCompletedQuizzes(
        resultRes.data.map(Number)
      );

      
      const assignmentRes = await API.get(
        `/course/${id}/assignments`
      );

      setAssignments(assignmentRes.data);

      
      const submittedRes = await API.get(
        `/course/${id}/submitted-assignments`
      );

     setSubmittedAssignments(submittedRes.data);
      

    } catch (err) {

      console.log(err);
      } finally {

  setLoading(false);
  
      
    }
  };

  const markCompleted = async (lessonId) => {

    try {

      await API.post(
        `/lessons/${lessonId}/complete`
      );

      setCompletedLessons(
  [...new Set([
    ...completedLessons,
    lessonId
  ])]
);
    } catch (err) {

      console.log(err);

      alert("Failed");
    }
  };

  const submitAssignment = async (assignmentId) => {

    try {

      const formData = new FormData();

      formData.append("file", selectedFile);

      await API.post(
        `/assignment/${assignmentId}/submit`,
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data"
          }
        }
      );

     fetchData();
      alert("Assignment Submitted");

    } catch (err) {

      console.log(err);

      alert("Upload Failed");
    }
  };

const downloadCertificate = async () => {

  try {

    const response = await API.get(
      `/certificate/${id}`,
      {
        responseType: "blob"
      }
    );

    const url = window.URL.createObjectURL(
      new Blob([response.data])
    );

    const link = document.createElement("a");

    link.href = url;

    link.setAttribute(
      "download",
      "certificate.pdf"
    );

    document.body.appendChild(link);

    link.click();

  } catch (err) {

    console.log(err);

    if (err.response?.status === 403) {

    alert(
      "Your certificate is locked.\n\nPlease wait for the instructor to evaluate all submitted assignments."
    );

  } else {

    alert(
      "Unable to download certificate right now. Please try again later."
    );
  }
  }
};

  if (loading) {

    return (

      <div className="p-6 text-xl">
        Loading...
      </div>

    );
  }

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Course Lessons
      </h1>
     
      {currentLesson && (

  <div className="bg-blue-100 p-6 rounded-xl mb-6">

    <h2 className="text-2xl font-bold mb-2">
      Continue Learning
    </h2>

    <p className="mb-4">
      Continue from:
      <strong> {currentLesson.title}</strong>
    </p>

    <button
      onClick={() => {

        document
          .getElementById(
            `lesson-${currentLesson.id}`
          )
          ?.scrollIntoView({
            behavior: "smooth"
          });

      }}
      className="bg-blue-500 text-white px-4 py-2 rounded"
    >
      Continue
    </button>

  </div>

)}


      <div className="space-y-6">

        {lessons.map((lesson) => (

          <div
           id={`lesson-${lesson.id}`}
            key={lesson.id}
            className="bg-white p-6 rounded-xl shadow"
          >

            <h2 className="text-2xl font-bold mb-4">
              {lesson.title}
            </h2>

            {lesson.video_url && (

              <iframe
                width="100%"
                height="400"
                src={lesson.video_url.replace(
                  "watch?v=",
                  "embed/"
                )}
                title="Lesson Video"
                frameBorder="0"
                allowFullScreen
                className="rounded mb-4"
              ></iframe>

            )}

            {lesson.pdf_file && (

              <a
                href={`http://127.0.0.1:8000/storage/${lesson.pdf_file}`}
                target="_blank"
                rel="noreferrer"
                className="text-red-500 block mb-4"
              >
                View PDF
              </a>

            )}

            {lesson.content && (

              <p className="mb-4">
                {lesson.content}
              </p>

            )}

            {completedLessons.includes(
              lesson.id
            ) ? (

              <button className="bg-green-500 text-white px-4 py-2 rounded">
                Completed
              </button>

            ) : (

              <button
                onClick={() =>
                  markCompleted(lesson.id)
                }
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Mark as Completed
              </button>

            )}

          </div>

        ))}

      </div>

     

     {/* QUIZZES */}

{completedLessons.length === lessons.length ? (

<div className="mt-10">

  <h2 className="text-3xl font-bold mb-6">
    Quizzes
  </h2>

 {loading ? (

  <p>Loading quizzes...</p>

) : quizzes.length === 0 ? (

  <p>No quizzes available</p>

) : null}

  {quizzes.map((quiz) => (

    <div
      key={quiz.id}
      className="bg-white p-6 rounded-xl shadow mb-4"
    >

      <h3 className="text-2xl font-bold mb-4">
        {quiz.title}
      </h3>
     
      {completedQuizzes.includes(
        quiz.id
      ) ? (

        <button
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Quiz Completed
        </button>

      ) : (

        <button
          disabled={completedQuizzes.includes(Number(quiz.id))}
          onClick={() =>
            navigate(`/quiz/${quiz.id}`)
          }
          className={`px-4 py-2 rounded text-white ${
            completedQuizzes.includes(Number(quiz.id))
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-purple-500"
          }`}
        >
          {completedQuizzes.includes(Number(quiz.id))
            ? "Quiz Completed"
            : "Start Quiz"}
        </button>

      )}

    </div>

  ))}

</div>

) : (

<div className="mt-10 bg-yellow-100 p-4 rounded-xl">

  <p className="text-yellow-800 font-bold">
    Complete all lessons to unlock quizzes.
  </p>

</div>

)}

      {/* ASSIGNMENTS */}

{completedLessons.length === lessons.length ? (

<div className="mt-10">

  <h2 className="text-3xl font-bold mb-6">
    Assignments
  </h2>

 {loading ? (

  <p>Loading assignments...</p>

) : assignments.length === 0 ? (

  <p>No assignments available</p>

) : null}

  {assignments.map((assignment) => (

    <div
      key={assignment.id}
      className="bg-white p-6 rounded-xl shadow mb-4"
    >

      <h3 className="text-2xl font-bold mb-2">
        {assignment.title}
      </h3>

      <p className="mb-4">
        {assignment.description}
      </p>

      <p className="mb-4 text-red-500">
        Deadline: {assignment.deadline}
      </p>

      {submittedAssignments.find(
  item => item.assignment_id === assignment.id
) ? (

  <div className="bg-green-100 p-4 rounded">

    <p className="font-bold text-green-700">
      Assignment Submitted
    </p>

    {submittedAssignments.find(
      item => item.assignment_id === assignment.id
    )?.evaluated && (

      <>

        <p className="mt-2">
          <strong>Marks:</strong>{" "}
          {
            submittedAssignments.find(
              item =>
                item.assignment_id === assignment.id
            )?.marks
          }
        </p>

        <p className="mt-2">
          <strong>Feedback:</strong>{" "}
          {
            submittedAssignments.find(
              item =>
                item.assignment_id === assignment.id
            )?.feedback
          }
        </p>

      </>

    )}

  </div>



      ) : (

        <>

          <input
            type="file"
            onChange={(e) =>
              setSelectedFile(
                e.target.files[0]
              )
            }
            className="mb-4"
          />

          <br />

          <button
            onClick={() =>
              submitAssignment(
                assignment.id
              )
            }
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Submit Assignment
          </button>

        </>

      )}

    </div>

  ))}

</div>

) : (

<div className="mt-6 bg-yellow-100 p-4 rounded-xl">

  <p className="text-yellow-800 font-bold">
    Complete all lessons to unlock assignments.
  </p>

</div>

)}
   
          <p>
          Lessons:
          {completedLessons.length} / {lessons.length}
          </p>

          <p>
          Quizzes:
          {completedQuizzes.length} / {quizzes.length}
          </p>

          <p>
          Assignments:
          {submittedAssignments.length} / {assignments.length}
          </p>
      {/* CERTIFICATE */}

      {completedLessons.length ===
        lessons.length &&
      completedQuizzes.length ===
        quizzes.length &&
      submittedAssignments.length ===
        assignments.length &&
      lessons.length > 0 ? (

        <div className="mt-10">

          <button
            onClick={downloadCertificate}
            className="bg-green-600 text-white px-6 py-3 rounded-xl"
          >
            Download Certificate
          </button>

        </div>

      ) : null}

    </div>
  );
}

export default StudentCourseDetails;