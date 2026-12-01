import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";
import {
  deleteRestaurantById,
  getRestaurantById,
} from "../../services/restaurantService";

import { useAuth } from "../../context/AuthContext";

function RestaurantDetails() {
  const [error, setError] = useState(null);
  const [restaurants, setRestaurants] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [formData, setFormData] = useState({
    text: "",
    rating: "",
  });

  const { restaurantID } = useParams();

  async function loadRestaurantDetails() {
    const response = await getRestaurantById(restaurantID);
    setRestaurants(response.restaurant);
  }

  async function handleDeleteRestaurant() {
    await deleteRestaurantById(restaurantID);
    navigate("/restaurants");
  }

  const navigate = useNavigate();

  const { user } = useAuth();

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const response = await createReview(restaurantID, formData);
    loadRestaurantDetails();
    setFormData({
      text: "",
      rating: "",
    });
  }

  useEffect(() => {
    loadRestaurantDetails();
  }, []);

  return (
    <div>
      <h1>Restaurant Details</h1>
      {restaurants ? (
        <>
          <img src={restaurants.pictureUrl}></img>
          <p>Name: {restaurants.restaurantName}</p>
          <p>Location: {restaurants.location}</p>

          {user._id === restaurants.owner._id ? (
            <>
              <button onClick={handleDeleteRestaurant}>
                Delete Restaurant
              </button>
              <Link to={`/restaurant/${restaurantID}/edit`}>Edit</Link>{" "}
            </>
          ) : null}
        </>
      ) : null}
      <p>{error}</p>
    </div>
  );
}

export default RestaurantDetails;
