import { useEffect,useState } from "react";
import API from "../services/api";

function CreateCourse() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [level, setLevel] = useState("");
  const [duration, setDuration] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [status, setStatus] = useState("draft");


useEffect(() => {
  fetchCategories();
}, []);

const fetchCategories = async () => {
  try {

    const res = await API.get("/categories");
    
    setCategories(res.data);

  } catch (err) {
    console.log(err);
  }
};
  const createCourse = async () => {
    try {
      const formData = new FormData();

formData.append("title", title);
formData.append("description", description);
formData.append("level", level);
formData.append("duration", duration);
formData.append("category_id", categoryId);
formData.append("status", status);

if (thumbnail) {
  formData.append("thumbnail", thumbnail);
}

await API.post("/courses", formData, {
  headers: {
    "Content-Type": "multipart/form-data",
  },
});

      alert("Course Created");

      setTitle("");
      setDescription("");
      setLevel("");
      setDuration("");

    } catch (err) {
      console.log(err.response.data);
      alert("Failed");
    }
  };

  

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          Create Course
        </h1>

        <input
          type="text"
          placeholder="Title"
          className="w-full border p-3 mb-4 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          className="w-full border p-3 mb-4 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="text"
          placeholder="Level"
          className="w-full border p-3 mb-4 rounded"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        />

        <input
          type="number"
          placeholder="Duration"
          className="w-full border p-3 mb-4 rounded"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />

        <select
        className="w-full border p-3 mb-4 rounded"
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}>

        <option value="">Select Category</option>

        {Array.isArray(categories) &&
        categories.map((category) => (

          <option
            key={category.id}
            value={category.id}>
            {category.name}
          </option>

        ))}

</select>
<select
  className="w-full border p-3 mb-4 rounded"
  value={status}
  onChange={(e) => setStatus(e.target.value)}
>

  <option value="draft">
    Draft
  </option>

  <option value="published">
    Published
  </option>

</select>
        <input
          type="file"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) => setThumbnail(e.target.files[0])}
        />

        <button
          onClick={createCourse}
          className="w-full bg-blue-500 text-white py-3 rounded hover:bg-blue-600"
        >
          Create Course
        </button>

      </div>

    </div>
  );
}

export default CreateCourse;