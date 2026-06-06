import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function InstructorAssignments() {

  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {

    try {

      const coursesRes = await API.get(
        "/my-created-courses"
      );

      const courses = coursesRes.data;

      let allAssignments = [];

      for (const course of courses) {

        const res = await API.get(
          `/course/${course.id}/assignments`
        );

        const formatted = res.data.map(
          (assignment) => ({
            ...assignment,
            course_title: course.title
          })
        );

        allAssignments.push(...formatted);
      }

      setAssignments(allAssignments);

    } catch (err) {
      console.log(err);
      } finally {

  setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          My Assignments
        </h1>

        {loading ? (

  <p>Loading assignments...</p>

) : assignments.length === 0 ? (

  <p>No assignments found</p>

) : null}

        {assignments.map((assignment) => (

          <div
            key={assignment.id}
            className="bg-white p-6 rounded-xl shadow mb-4"
          >

            <h2 className="text-2xl font-bold mb-2">
              {assignment.title}
            </h2>

            <p className="mb-2 text-gray-600">
              Course: {assignment.course_title}
            </p>

            <p className="mb-2">
              {assignment.description}
            </p>

            <p className="mb-4 text-red-500">
              Deadline: {assignment.deadline}
            </p>

            <Link
              to={`/assignment/${assignment.id}/submissions`}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              View Submissions
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}

export default InstructorAssignments;