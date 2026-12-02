import { useState, useEffect } from "react";
import {
  getAllUsers,
  deleteUser,
  restoreUser,
} from "../../services/adminService";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  async function loadUsers() {
    try {
      const response = await getAllUsers();
      setUsers(response);
    } catch (err) {
      setError(err.response.data.message);
      setTimeout(() => {
        setError("");
      }, 10000);
    }
  }

  async function restore(user) {
    try {
      await restoreUser(user);
      loadUsers();
    } catch (err) {
      setError(err.response.data.message);
      setTimeout(() => {
        setError("");
      }, 10000);
    }
  }

  async function deletes(user) {
    try {
      await deleteUser(user);
      loadUsers();
    } catch (err) {
      setError(err.response.data.message);
      setTimeout(() => {
        setError("");
      }, 10000);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);
  return (
    <div>
      <h2>admin panel</h2>
      {users.length > 0 ? (
        users.map((oneUser) => (
          <div key={oneUser._id}>
            <p>username : {oneUser.username}</p>
            {oneUser.isDeleted ? (
              <button
                onClick={() => {
                  restore(oneUser._id);
                }}
              >
                restore
              </button>
            ) : (
              <button
                onClick={() => {
                  deletes(oneUser._id);
                }}
              >
                delete
              </button>
            )}
          </div>
        ))
      ) : (
        <p>NO users to show</p>
      )}
      <p>{error}</p>
    </div>
  );
}

export default AdminUsers;
