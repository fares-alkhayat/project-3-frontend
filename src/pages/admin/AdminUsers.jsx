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
    <div className="admin-page">
      <p className="eyebrow">QUICK BITE CONTROL ROOM</p>
      <h1>Manage <span>users.</span></h1>
      {users.length > 0 ? (
        <div className="admin-card-grid">
          {users.map((oneUser) => (
            <div className="admin-card" key={oneUser._id}>
              <span className="status-label">{oneUser.isDeleted ? "Inactive" : "Active"}</span>
              <h2>{oneUser.username}</h2>
              {oneUser.isDeleted ? (
                <button onClick={() => restore(oneUser._id)}>Restore account</button>
              ) : (
                <button className="danger-button" onClick={() => deletes(oneUser._id)}>Deactivate account</button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p>No users to show</p>
      )}
      <p className="error">{error}</p>
    </div>
  );
}

export default AdminUsers;
