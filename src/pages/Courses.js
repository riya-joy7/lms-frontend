import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Courses() {

  const [courses, setCourses] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
const [selectedCategory, setSelectedCategory] = useState("");
const [enrolledCourses, setEnrolledCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
    fetchCategories();
    fetchEnrolledCourses();
  }, [page,selectedCategory,search]);

  const fetchCourses = async () => {

  try {

    let url = `/courses?page=${page}`;

    if (selectedCategory) {
      url += `&category_id=${selectedCategory}`;
    }
    if (search) {
      url += `&search=${search}`;
    }

    const res = await API.get(url);

    setCourses(res.data.data);

    setLastPage(res.data.last_page);

  } catch (err) {
    console.log(err);
  }
};
const fetchCategories = async () => {
  try {

    const res = await API.get("/all-categories");

    setCategories(res.data);

  } catch (err) {
    console.log(err);
  }
};
  const enrollCourse = async (id) => {
    try {

      await API.post(`/enroll/${id}`);
      setEnrolledCourses([...enrolledCourses, id]);

      alert("Enrolled Successfully");

    } catch (err) {
      console.log(err);
      alert("Already enrolled or failed");
    }
  };

  const navigate = useNavigate();

  const openCourse = async (courseId) => {

  try {

    await API.get(`/courses/${courseId}/lessons`);

    navigate(`/courses/${courseId}`);

  } catch (err) {

    if (err.response?.status === 403) {

      alert("Please enroll first");

    } else {

      alert("Cannot open course");

    }

    console.log(err);
  }
};

const fetchEnrolledCourses = async () => {

  try {

    const res = await API.get("/my-courses");

    const ids = res.data.map((course) => course.id);

    setEnrolledCourses(ids);

  } catch (err) {

    console.log(err);
  }
};

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        All Courses
      </h1>
      <input
        type="text"
        placeholder="Search courses..."
        className="w-full border p-3 mb-6 rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex gap-2 mb-6 flex-wrap">

  <button
    onClick={() => {setSelectedCategory("");
      setPage(1); 
    }}
    className={`px-4 py-2 rounded ${
      selectedCategory === ""
        ? "bg-blue-500 text-white"
        : "bg-white border"
    }`}
  >
    All
  </button>

  {Array.isArray(categories) &&
    categories.map((category) => (

      <button
        key={category.id}
        onClick={() =>{ setSelectedCategory(category.id);
          setPage(1);
        }}
        className={`px-4 py-2 rounded ${
          selectedCategory === category.id
            ? "bg-blue-500 text-white"
            : "bg-white border"
        }`}
      >
        {category.name}
      </button>

    ))}

</div>

      <div className="grid md:grid-cols-3 gap-6">

        {Array.isArray(courses) &&
  courses.map((course) => (

          <div
            key={course.id}
            className="bg-white p-5 rounded-xl shadow"
          >
            {course.thumbnail && (

            <img
              src={`http://127.0.0.1:8000/storage/${course.thumbnail}`}
              alt={course.title}
              className="w-full h-48 object-cover rounded mb-4"
            />

          )}

            <h2 className="text-xl font-bold mb-2">
              {course.title}
            </h2>

            <p className="text-gray-600 mb-4">
              {course.description}
            </p>

            <p className="mb-2">
              Level: {course.level}
            </p>

            <p className="mb-4">
              Duration: {course.duration} hrs
            </p>

            <button
  onClick={() => openCourse(course.id)} className="bg-gray-800 text-white px-4 py-2 rounded mr-2">Open</button>

            {enrolledCourses.includes(course.id) ? (

  <button className="bg-green-500 text-white px-4 py-2 rounded">
    Enrolled
  </button>

) : (

  <button
    onClick={() => enrollCourse(course.id)}
    className="bg-blue-500 text-white px-4 py-2 rounded"
  >
    Enroll
  </button>

)}

          </div>

        ))}

      </div>
      <div className="flex justify-center gap-4 mt-8">

  <button
    onClick={() => setPage(page - 1)}
    disabled={page === 1}
    className="bg-gray-500 text-white px-4 py-2 rounded disabled:opacity-50"
  >
    Previous
  </button>

  <span className="text-xl font-bold">
    Page {page}
  </span>

  <button
    onClick={() => setPage(page + 1)}
    disabled={page === lastPage}
    className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
  >
    Next
  </button>

</div>

    </div>
    
  );
}

export default Courses;