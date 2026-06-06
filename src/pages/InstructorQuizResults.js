import { useEffect, useState } from "react";
import API from "../services/api";
import { useParams } from "react-router-dom";

function InstructorQuizResults() {

  const { quizId } = useParams();

  const [data, setData] = useState(null);

  useEffect(() => {

    fetchAnalytics();

  }, []);

  const fetchAnalytics = async () => {

    try {

      const res = await API.get(
        `/quiz/${quizId}/analytics`
      );

      setData(res.data);

    } catch (err) {

      console.log(err);
    }
  };

  if (!data) {

    return <p>Loading...</p>;
  }

  return (

    <div className="min-h-screen p-6 bg-gray-100">

      <h1 className="text-3xl font-bold mb-6">
        Quiz Analytics
      </h1>

      <div className="grid grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold">
            Attempts
          </h2>

          <p className="text-3xl mt-2">
            {data.attempts}
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold">
            Average Score
          </h2>

          <p className="text-3xl mt-2">
            {data.average_score}
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold">
            Highest Score
          </h2>

          <p className="text-3xl mt-2">
            {data.highest_score}
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold">
            Pass Rate
          </h2>

          <p className="text-3xl mt-2">
            {data.pass_rate}%
          </p>
        </div>

      </div>

      <div className="bg-white p-6 rounded shadow mt-8">

        <h2 className="text-2xl font-bold mb-4">
          Attempts List
        </h2>

        {data.results.map((result) => (

          <div
            key={result.id}
            className="border-b py-3"
          >

            <p>
              User ID: {result.user_id}
            </p>

            <p>
              Score: {result.score}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default InstructorQuizResults;