import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function LessonPreview() {

  const { id } = useParams();

  const [lesson, setLesson] = useState(null);

  useEffect(() => {
    fetchLesson();
  }, []);

  const fetchLesson = async () => {

    try {

      const res = await API.get(`/lessons/${id}`);

      setLesson(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  if (!lesson) {

    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          {lesson.title}
        </h1>

        {lesson.content && (

          <div className="mb-6">

            <h2 className="text-xl font-semibold mb-2">
              Lesson Content
            </h2>

            <p className="text-gray-700 leading-7">
              {lesson.content}
            </p>

          </div>

        )}

        {lesson.video_url && (

          <div className="mb-6">

            <h2 className="text-xl font-semibold mb-2">
              Lesson Video
            </h2>

            <iframe
              width="100%"
              height="450"
              src={lesson.video_url.replace("watch?v=", "embed/")}
              title="Lesson Video"
              allowFullScreen
              className="rounded-lg"
            />

          </div>

        )}

        {lesson.pdf_file && (

          <div className="mb-6">

            <h2 className="text-xl font-semibold mb-2">
              Lesson PDF
            </h2>

            <a
              href={`http://127.0.0.1:8000/storage/${lesson.pdf_file}`}
              target="_blank"
              rel="noreferrer"
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              View PDF
            </a>

          </div>

        )}

      </div>

    </div>

  );
}

export default LessonPreview;