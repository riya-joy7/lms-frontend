import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [certificates, setCertificates] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await API.get("/my-courses-progress");
      setCourses(res.data);
    } catch (err) {
      console.log(err);
    }
  
  const certRes = await API.get(
  "/my-certificates"
);

setCertificates(certRes.data);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Student Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {courses.map((item, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-xl shadow"
          >
            <h2 className="text-xl font-semibold mb-2">
              {item.course.title}
            </h2>

            <p className="text-gray-600 mb-4">
              {item.course.description}
            </p>

            <div className="w-full bg-gray-300 rounded-full h-4">
              <div
                className="bg-green-500 h-4 rounded-full"
                style={{ width: `${item.progress}%` }}
              ></div>
            </div>

            <p className="mt-2 font-semibold">
              Progress: {item.progress}%
            </p>
          </div>
          
        ))}
<div className="mt-10">

  <h2 className="text-3xl font-bold mb-6">
    Certificates Earned
  </h2>

  {certificates.length === 0 ? (

    <p>No certificates earned yet</p>

  ) : (

    certificates.map((cert) => (

      <div
        key={cert.course_id}
        className="bg-white p-6 rounded-xl shadow mb-4"
      >

        <h3 className="text-2xl font-bold mb-2">
          {cert.course_title}
        </h3>

        <p className="mb-4 text-gray-600">
          Completed on: {cert.completed_at}
        </p>

        <button
          onClick={() =>
            window.open(
              `http://127.0.0.1:8000/api/certificate/${cert.course_id}`,
              "_blank"
            )
          }
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Download Certificate
        </button>

      </div>

    ))

  )}

</div>
      </div>

    </div>
  );
}

export default Dashboard;