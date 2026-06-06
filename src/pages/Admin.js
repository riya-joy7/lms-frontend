import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Admin() {

  const [stats, setStats] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {

    try {

      const res = await API.get("/admin/dashboard");

      setStats(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* USERS */}
        <div
          onClick={() => navigate("/admin/users")}
          className="bg-white p-6 rounded-xl shadow cursor-pointer hover:bg-gray-50"
        >

          <h2 className="text-lg text-gray-500">
            Total Users
          </h2>

          <p className="text-3xl font-bold mt-4">
            {stats.total_users}
          </p>

        </div>

        {/* COURSES */}
        <div
          onClick={() => navigate("/admin/courses")}
          className="bg-white p-6 rounded-xl shadow cursor-pointer hover:bg-gray-50"
        >

          <h2 className="text-lg text-gray-500">
            Total Courses
          </h2>

          <p className="text-3xl font-bold mt-4">
            {stats.total_courses}
          </p>

        </div>

        {/* ENROLLMENTS */}
        <div
          className="bg-white p-6 rounded-xl shadow"
        >

          <h2 className="text-lg text-gray-500">
            Total Enrollments
          </h2>

          <p className="text-3xl font-bold mt-4">
            {stats.total_enrollments}
          </p>

        </div>

      </div>

    </div>
  );
}

export default Admin;