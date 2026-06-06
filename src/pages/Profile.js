import { useEffect, useState } from "react";
import API from "../services/api";

function Profile() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {

    try {

      const res = await API.get("/profile");

      setName(res.data.name);
      setEmail(res.data.email);

    } catch (err) {
      console.log(err);
    }
  };

  const updateProfile = async () => {

    try {

      await API.put("/profile", {
        name,
        email,
        password
      });

      alert("Profile Updated");

    } catch (err) {

      console.log(err);

      alert("Update Failed");
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          My Profile
        </h1>

        <input
          type="text"
          placeholder="Name"
          className="w-full border p-3 mb-4 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 mb-4 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="New Password (optional)"
          className="w-full border p-3 mb-4 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={updateProfile}
          className="w-full bg-blue-500 text-white py-3 rounded"
        >
          Update Profile
        </button>

      </div>

    </div>
  );
}

export default Profile;