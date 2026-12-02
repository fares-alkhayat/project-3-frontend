import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";
import {
  deleteRestaurantById,
  getRestaurantById,
  getMenuItems,
  getReviews,
  createReview,
  deleteMenuItems,
} from "../../services/restaurantService";

import { useAuth } from "../../context/AuthContext";
import { addItemToCart } from "../../services/cartService";


function RestaurantDetails() {
  const [error, setError] = useState(null);
  const [restaurants, setRestaurants] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [formData, setFormData] = useState({
    text: "",
    rating: "",
  });

  const { restaurantID } = useParams();

  async function loadRestaurantDetails() {
    try {
    const response = await getRestaurantById(restaurantID);
    console.log(response);
    setRestaurants(response.restaurant);
    console.log(response.reviews) }
    catch (err) {
      setError(err.response.data.message)
    }
        // setReviews(response.reviews);
  }

  async function loadMenuItems() {
    try {
    const response = await getMenuItems(restaurantID);
    console.log('menu items', response);
    setMenuItems(response.menu);
  }
    catch (err) {
      setError(err.response.data.message) }
    }

  async function loadReviews() {
    try {
    const response = await getReviews(restaurantID);
    console.log('this is reviews', response);
    setReviews(response);
  }     catch (err) {
      setError(err.response.data.message) } }

  async function handleDeleteRestaurant() {
    try {
    await deleteRestaurantById(restaurantID);
    navigate("/restaurants");
  }     catch (err) {
      setError(err.response.data.message) } }

  async function handleDeleteMenuItem(menuItemID) {
    try {
    await deleteMenuItems(restaurantID, menuItemID);
    navigate(`/restaurants`);
  }     catch (err) {
      setError(err.response.data.message) }
    }

  const navigate = useNavigate();

  const { user } = useAuth();
  console.log(user);

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }
async function handleAddToCart(itemId) {
  try {
    const response = await addItemToCart(itemId)
  } catch (error) {
    console.log(error)
  }
  
}
  async function handleSubmit(event) {
    
    event.preventDefault();

    const response = await createReview(restaurantID, formData);
    try {
    setFormData({
      text: "",
      rating: "",
    });
  }   catch (err) {
      setError(err.response.data.message) } }

  useEffect(() => {
    loadRestaurantDetails();
    loadMenuItems();
    loadReviews();
  }, []);

  return (
    <div className="restaurant-detail-page">
      <h1>Restaurant Details</h1>
      {restaurants ? (
        <>
          <img src={restaurants.pictureUrl}></img>
          <p>Name: {restaurants.restaurantName}</p>
          <p>Owner: {restaurants.owner.username}</p>
          <p>Location: {restaurants.location}</p>

          {user._id === restaurants.owner._id ? (
            <div className="restaurant-actions">
              <button className="danger-button" onClick={handleDeleteRestaurant}>
                Delete Restaurant
              </button>
              <Link className="action-link" to={`/restaurants/${restaurantID}/edit`}>Edit Restaurant</Link>
              <Link className="action-link" to={`/restaurants/${restaurantID}/create-item`}>Create Dish</Link>
            </div>
          ) : null}
        </>
      ) : null}

      <h1>Menu Items</h1>



      <section className="menu-grid">
      { menuItems && menuItems.map((oneMenuItem) => (
        <div className="menu-card" key={oneMenuItem._id}>
          <img src={oneMenuItem.pictureUrl}></img>
          <p>Name: {oneMenuItem.dishName}</p>
          <p>Price: {oneMenuItem.price}</p>
          <button onClick={()=>{handleAddToCart(oneMenuItem._id)}}>Add to Cart</button>
          {user._id === restaurants.owner._id ? (
            <>
              <Link to={`/restaurants/${restaurantID}/${oneMenuItem._id}/edit`}>Edit Dish</Link>{" "}
              <button onClick={() => {handleDeleteMenuItem(oneMenuItem._id)}}>Delete Dish</button></>
) : null}
        </div>
      ))}
      </section>

      <h1>Reviews</h1>

      <h2>Place a review!</h2>
      <form className="review-form" onSubmit={handleSubmit}>
        <label htmlFor="text">Text:</label>
        <input
          type="text"
          id="text"
          name="text"
          value={formData.text}
          onChange={handleChange}
        />


        <label htmlFor="rating">Rating:</label>
        <select onChange={handleChange} name="rating" id="rating">
          <option>Select...</option>
          <option value="5">★★★★★ - Excellent</option>
          <option value="4">★★★★☆ - Good</option>
          <option value="3">★★★☆☆ - Average</option>
          <option value="2">★★☆☆☆ - Bad</option>
          <option value="1">★☆☆☆☆ - Poor</option>
        </select>
        <button>Create Review</button>
      </form>

      <section className="review-list">
      {reviews &&
        reviews.map((oneReview) => (
          <div className="review-card" key={oneReview._id}>
            <p>
              Review by {oneReview.user.username} at {oneReview.createdAt}
            </p>
            <p>"{oneReview.text}"</p>
            <p>Rating: {oneReview.rating}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default RestaurantDetails;
