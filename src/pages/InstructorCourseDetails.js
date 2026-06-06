import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate, useParams } from "react-router-dom";

function InstructorCourseDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [editingLesson, setEditingLesson] = useState(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [pdfFile, setPdfFile] = useState(null);

  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    fetchLessons();
  }, [id]);

  // ✅ FIXED FETCH (important)
  const fetchLessons = async () => {
    try {
      const res = await API.get(`/courses/${id}/lessons`);

      console.log("RAW:", res.data);

      const sorted = [...res.data].sort(
        (a, b) => a.position - b.position
      );

      console.log("SORTED:", sorted);

      setLessons(sorted);

    } catch (err) {
      console.log(err);
    }
  };

  // ✅ MOVE UP (safe + refetch)
  const moveUp = async (lessonId) => {
    try {
      console.log("Moving up:", lessonId);

      await API.post(`/lessons/${lessonId}/move-up`);

      await fetchLessons();

    } catch (err) {
      console.log(err);
    }
  };

  // ✅ MOVE DOWN (safe + refetch)
  const moveDown = async (lessonId) => {
    try {
      console.log("Moving down:", lessonId);

      await API.post(`/lessons/${lessonId}/move-down`);

      await fetchLessons();

    } catch (err) {
      console.log(err);
    }
  };

  const deleteLesson = async (lessonId) => {
    try {
      await API.delete(`/lessons/${lessonId}`);

      alert("Lesson Deleted");

      fetchLessons();

    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  const editLesson = (lesson) => {
    setEditingLesson(lesson);

    setTitle(lesson.title);
    setContent(lesson.content || "");
    setVideoUrl(lesson.video_url || "");
  };

  const updateLesson = async () => {
    try {
      const formData = new FormData();

      formData.append("title", title);
      formData.append("content", content);
      formData.append("video_url", videoUrl);

      if (pdfFile) {
        formData.append("pdf_file", pdfFile);
      }

      await API.post(
        `/lessons/${editingLesson.id}?_method=PUT`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Lesson Updated");

      setEditingLesson(null);

      fetchLessons();

    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Course Lessons
      </h1>

      <div className="space-y-6">

        {Array.isArray(lessons) &&
          lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="bg-white p-6 rounded-xl shadow"
            >

              <h2 className="text-2xl font-bold mb-4">
                {lesson.title}
              </h2>

              {lesson.video_url && (
                <a
                  href={lesson.video_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-500 block mb-4"
                >
                  Watch Video
                </a>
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
                <p className="mb-4">{lesson.content}</p>
              )}

              {/* ✅ MOVE BUTTONS */}
              <button
                onClick={() => moveUp(lesson.id)}
                className="bg-gray-500 text-white px-3 py-2 rounded mr-2"
              >
                ↑
              </button>

              <button
                onClick={() => moveDown(lesson.id)}
                className="bg-gray-700 text-white px-3 py-2 rounded mr-2"
              >
                ↓
              </button>

              <button
                onClick={() =>
                  navigate(`/lesson-preview/${lesson.id}`)
                }
                className="bg-indigo-500 text-white px-4 py-2 rounded mr-2"
              >
                Preview
              </button>

              <button
                onClick={() => editLesson(lesson)}
                className="bg-yellow-500 text-white px-4 py-2 rounded mr-2"
              >
                Edit Lesson
              </button>

              <button
                onClick={() => deleteLesson(lesson.id)}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Delete Lesson
              </button>

            </div>
          ))}
      </div>

      {/* EDIT FORM */}
      {editingLesson && (
        <div className="bg-white p-6 rounded-xl shadow mt-10">

          <h2 className="text-2xl font-bold mb-4">
            Edit Lesson
          </h2>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-3 mb-4 rounded"
            placeholder="Lesson Title"
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border p-3 mb-4 rounded"
            placeholder="Content"
          />

          <input
            type="text"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="w-full border p-3 mb-4 rounded"
            placeholder="Video URL"
          />

          <input
            type="file"
            className="w-full border p-3 mb-4 rounded"
            onChange={(e) => setPdfFile(e.target.files[0])}
          />

          <button
            onClick={updateLesson}
            className="bg-blue-500 text-white px-6 py-3 rounded"
          >
            Update Lesson
          </button>

        </div>
      )}

    </div>
  );
}

export default InstructorCourseDetails;