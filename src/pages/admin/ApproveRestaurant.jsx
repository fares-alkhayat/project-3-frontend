import { useState, useEffect } from "react";
import {
  getAllRestaurants,
  approveRestaurant,
  disApproveRestaurant,
} from "../../services/adminService";
function ApproveRestaurant() {
  const [restaurants, setRestaurants] = useState([]);
  const [error, setError] = useState("");
  async function loadRestaurants() {
    try {
      const response = await getAllRestaurants();
      setRestaurants(response);
    } catch (err) {
      setError(err.response.data.message);
      setTimeout(() => {
        setError("");
      }, 10000);
    }
  }

  async function approve(restaurant) {
    try {
      await approveRestaurant(restaurant);
      loadRestaurants();
    } catch (err) {
      setError(err.response.data.message);
      setTimeout(() => {
        setError("");
      }, 10000);
    }
  }

  async function disapprove(restaurant) {
    try {
      await disApproveRestaurant(restaurant);
      loadRestaurants();
    } catch (err) {
      setError(err.response.data.message);
      setTimeout(() => {
        setError("");
      }, 10000);
    }
  }

  useEffect(() => {
    loadRestaurants();
  }, []);
  return (
    <div className="admin-page">
      <p className="eyebrow">QUICK BITE CONTROL ROOM</p>
      <h1>Restaurant <span>approvals.</span></h1>
      {restaurants.length > 0 ? (
        <div className="admin-card-grid">
          {restaurants.map((oneRestaurant) => (
            <div className="admin-card" key={oneRestaurant._id}>
              <span className="status-label">{oneRestaurant.isApproved ? "Approved" : "Needs approval"}</span>
              <h2>{oneRestaurant.restaurantName}</h2>
              <p>Owner: {oneRestaurant.owner.username}</p>
              {oneRestaurant.isApproved ? (
                <button className="danger-button" onClick={() => disapprove(oneRestaurant._id)}>
                  Disapprove
                </button>
              ) : (
                <button onClick={() => approve(oneRestaurant._id)}>
                  Approve
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p>No restaurants to show</p>
      )}
      <p className="error">{error}</p>
    </div>
  );
}

export default ApproveRestaurant;
