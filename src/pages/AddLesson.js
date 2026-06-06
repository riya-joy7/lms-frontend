import { useState } from "react";
import API from "../services/api";
import { useParams } from "react-router-dom";

function AddLesson() {

  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [pdfFile, setPdfFile] = useState(null);

  const addLesson = async () => {

    try {

      const formData = new FormData();

      formData.append("course_id", id);
      formData.append("title", title);
      formData.append("content", content);
      formData.append("video_url", videoUrl);

      if (pdfFile) {
        formData.append("pdf_file", pdfFile);
      }

      await API.post("/lessons", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Lesson Added");

      setTitle("");
      setContent("");
      setVideoUrl("");
      setPdfFile(null);

    } catch (err) {
      console.log(err.response.data);
      alert("Failed");
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          Add Lesson
        </h1>

        <input
          type="text"
          placeholder="Lesson Title"
          className="w-full border p-3 mb-4 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Lesson Content"
          className="w-full border p-3 mb-4 rounded"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <input
          type="text"
          placeholder="Video URL"
          className="w-full border p-3 mb-4 rounded"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
        />

        <input
          type="file"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) => setPdfFile(e.target.files[0])}
        />

        <button
          onClick={addLesson}
          className="w-full bg-blue-500 text-white py-3 rounded hover:bg-blue-600"
        >
          Add Lesson
        </button>

      </div>

    </div>
  );
}

export default AddLesson;