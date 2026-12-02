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
    <div>
      <h2>admin panel</h2>
      {restaurants.length > 0 ? (
        restaurants.map((oneRestaurant) => (
          <div key={oneRestaurant._id}>
            <p>restaurant name :{oneRestaurant.restaurantName}</p>
            <p>owner : {oneRestaurant.owner.username}</p>
            <p>
              {oneRestaurant.isApproved ? (
                /*  <p>Approved</p> */
                <button
                  onClick={() => {
                    disapprove(oneRestaurant._id);
                  }}
                >
                  disapprove
                </button>
              ) : (
                <button
                  onClick={() => {
                    approve(oneRestaurant._id);
                  }}
                >
                  Approve
                </button>
                /* <p>not approved</p> */
              )}
            </p>
          </div>
        ))
      ) : (
        <p>No restaurants to show</p>
      )}
      <p>{error}</p>
    </div>
  );
}

export default ApproveRestaurant;
