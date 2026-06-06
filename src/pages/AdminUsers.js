import { useEffect, useState } from "react";
import API from "../services/api";

function AdminUsers() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {

    try {

      const res = await API.get("/admin/users");

      setUsers(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const changeRole = async (userId, roleId) => {

    try {

      await API.put(`/admin/users/${userId}/role`, {
        role_id: roleId,
      });

      alert("Role Updated");

      fetchUsers();

    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Manage Users
      </h1>

      <div className="bg-white p-5 rounded-xl shadow overflow-x-auto">

        <table className="w-full border">

          <thead className="bg-gray-200">

            <tr>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Role</th>
              <th className="p-2 border">Change Role</th>
            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr key={user.id} className="text-center">

                <td className="p-2 border">
                  {user.name}
                </td>

                <td className="p-2 border">
                  {user.email}
                </td>

                <td className="p-2 border">
                  {user.role_id}
                </td>

                <td className="p-2 border space-x-2">

                  <button
                    onClick={() => changeRole(user.id, 1)}
                    className="bg-purple-500 text-white px-3 py-1 rounded"
                  >
                    Admin
                  </button>

                  <button
                    onClick={() => changeRole(user.id, 2)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Instructor
                  </button>

                  <button
                    onClick={() => changeRole(user.id, 3)}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Student
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminUsers;