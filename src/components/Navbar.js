import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = Number(localStorage.getItem("role"));

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/");
  };

  return (

    <div className="bg-gray-900 text-white p-4 flex gap-4 items-center">

      {/* NOT LOGGED IN */}
      {!token && (
        <>
          <Link
            to="/login"
            className="bg-blue-500 px-4 py-2 rounded"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-green-500 px-4 py-2 rounded"
          >
            Register
          </Link>
        </>
      )}

      {/* ADMIN */}
      {role === 1 && (
        <>
        <Link to="/profile">
          Profile
        </Link>
          <Link to="/admin">
            Dashboard
          </Link>

          <Link to="/admin/users">
            Users
          </Link>

          <Link to="/admin/courses">
            Courses
          </Link>

          <Link to="/categories">
            Categories
          </Link>
        </>
      )}

      {/* INSTRUCTOR */}
      {role === 2 && (
        <>

        <Link to="/profile">
          Profile
        </Link>
          <Link to="/instructor" className="text-white px-4" >
           Dashboard
            </Link>
          <Link to="/create-course">
            Create Course
          </Link>

          <Link to="/my-courses">
            My Courses
          </Link>
          <Link to="/create-quiz">
            Create Quiz
          </Link>
          <Link to="/add-question">
        Add Question
      </Link>
      <Link to="/instructor/quizzes">
  Quizzes
</Link>

      <Link to="/create-assignment">
        Create Assignment
      </Link>
      <Link to="/instructor-assignments">
        Assignments
      </Link>
          
        </>
      )}

      {/* STUDENT */}
      {role === 3 && (
        <>
        <Link to="/profile">
          Profile
        </Link>
         <Link to="/dashboard">
            Dashboard
          </Link>
          <Link to="/courses">
            Courses
          </Link>

          <Link to="/student-courses">
            My Courses
          </Link>
        </>
      )}

      {/* LOGOUT */}
      {token && (
        <button
          onClick={logout}
          className="bg-red-500 px-4 py-2 rounded ml-auto"
        >
          Logout
        </button>
      )}

    </div>
  );
}

export default Navbar;