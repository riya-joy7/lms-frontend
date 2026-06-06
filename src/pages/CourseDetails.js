import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function CourseDetails() {

  const { id } = useParams();

  const [lessons, setLessons] = useState([]);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {

    fetchLessons();

    fetchCompletedLessons();

    fetchQuizzes();

    fetchAssignments();

  }, []);

  const fetchLessons = async () => {

    try {

      const res = await API.get(
        `/courses/${id}/lessons`
      );

      setLessons(res.data);

    } catch (err) {

      console.log(err);
    }
  };

  const fetchCompletedLessons = async () => {

    try {

      const res = await API.get(
        `/completed-lessons/${id}`
      );

      setCompletedLessons(res.data);

    } catch (err) {

      console.log(err);
    }
  };

  const fetchQuizzes = async () => {

    try {

      const res = await API.get(
        `/courses/${id}/quizzes`
      );

      setQuizzes(res.data);

    } catch (err) {

      console.log(err);
    }
  };

  const fetchAssignments = async () => {

    try {

      const res = await API.get(
        `/courses/${id}/assignments`
      );

      setAssignments(res.data);

    } catch (err) {

      console.log(err);
    }
  };

  const completeLesson = async (lessonId) => {

    try {

      await API.post(
        `/lesson/${lessonId}/complete`
      );

      alert("Lesson Completed");

      fetchCompletedLessons();

    } catch (err) {

      console.log(err);
    }
  };

  const allLessonsCompleted =

    lessons.length > 0 &&

    completedLessons.length === lessons.length;


    console.log("Lessons:", lessons.length);

console.log({
  lessons: lessons.length,
  completed: completedLessons.length,
  allLessonsCompleted
});
  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Course Lessons
      </h1>

      <div className="space-y-4">

        {lessons.map((lesson) => (

          <div
            key={lesson.id}
            className="bg-white p-5 rounded-xl shadow"
          >

            <h2 className="text-xl font-bold">
              {lesson.title}
            </h2>

            <p className="text-gray-600 mb-4">
              {lesson.content}
            </p>

            {lesson.video_url && (

              <iframe
                width="100%"
                height="315"
                src={lesson.video_url.replace(
                  "watch?v=",
                  "embed/"
                )}
                title={lesson.title}
                frameBorder="0"
                allowFullScreen
                className="rounded mt-4"
              ></iframe>

            )}

            {lesson.pdf_file && (

              <a
                href={`http://127.0.0.1:8000/storage/${lesson.pdf_file}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-red-500 text-white px-4 py-2 rounded mt-4"
              >
                View PDF
              </a>

            )}

            <button
              onClick={() =>
                completeLesson(lesson.id)
              }
              className="bg-green-500 text-white px-4 py-2 rounded mt-4"
            >
              Mark Complete
            </button>

          </div>

        ))}

      </div>

      <div className="mt-10">

  {!allLessonsCompleted ? (

    <div className="bg-yellow-100 p-4 rounded">

      Complete all lessons to unlock
      quizzes and assignments.

    </div>

  ) : (

    <>

      <h2 className="text-2xl font-bold mb-4">
        Quizzes
      </h2>

      {quizzes.length === 0 ? (

        <p>No quizzes available</p>

      ) : (

        quizzes.map((quiz) => (

          <div
            key={quiz.id}
            className="bg-white p-4 rounded shadow mb-4"
          >

            <h3 className="text-xl font-bold">
              {quiz.title}
            </h3>

            <button
              className="bg-purple-500 text-white px-4 py-2 rounded mt-3"
            >
              Start Quiz
            </button>

          </div>

        ))

      )}

      <h2 className="text-2xl font-bold mt-8 mb-4">
        Assignments
      </h2>

      {assignments.length === 0 ? (

        <p>No assignments available</p>

      ) : (

        assignments.map((assignment) => (

          <div
            key={assignment.id}
            className="bg-white p-4 rounded shadow mb-4"
          >

            <h3 className="text-xl font-bold">
              {assignment.title}
            </h3>

          </div>

        ))

      )}

    </>

  )}

</div>

    </div>

  );
}

export default CourseDetails;