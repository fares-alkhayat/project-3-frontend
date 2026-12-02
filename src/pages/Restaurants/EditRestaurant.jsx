import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import {
  createRestaurant,
  getAllCategory,
  getRestaurantById,
  updateRestaurantById
} from "../../services/restaurantService";

function EditRestaurant() {
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    restaurantName: "",
    location: "",
    pictureUrl: "",
  });
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const {restaurantID} = useParams()


  async function loadCategories() {
    try {
      const response = await getAllCategory();
      setCategories(response);
    } catch (err) {
      setError(err.response.data.message);
    }
  }


    async function loadRestaurantDetails() {
    try {
      const response = await getRestaurantById(restaurantID);
      console.log(response)
      setFormData(response.restaurant);
    } catch (err) {
      setError(err.response.data.message);
    }
  }
  useEffect(() => {
    loadCategories();
    loadRestaurantDetails()
  }, []);

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    try {
      event.preventDefault();
      const response = await updateRestaurantById(restaurantID,formData);
      navigate("/");
    } catch (err) {
      setError(err.response.data.message);
    }
  }
  return (
  <div className="restaurant-form-page">
      <header className="page-heading">
        <p className="eyebrow">KEEP YOUR PLACE FRESH</p>
        <h1>Edit your <span>restaurant.</span></h1>
        <p className="page-intro">Update the details so guests know what to expect.</p>
      </header>
      <form className="restaurant-form" onSubmit={handleSubmit}>
        <label htmlFor="restaurantName">Restaurant Name:</label>
        <input
          id="restaurantName"
          name="restaurantName"
          type="text"
          onChange={handleChange}
          value={formData.restaurantName}
          required
        ></input>
        <label htmlFor="location">location:</label>
        <input
          id="location"
          name="location"
          type="text"
          onChange={handleChange}
          value={formData.location}
          required
        ></input>
        <label htmlFor="pictureUrl">restaurant picture link:</label>
        <input
          id="pictureUrl"
          name="pictureUrl"
          type="text"
          onChange={handleChange}
          value={formData.pictureUrl}
          required
        ></input>

        <label htmlFor="category">Category</label>
        <select onChange={handleChange} name="category" id="category">
          {categories.map((oneCategory) => (
            <option value={oneCategory._id} key={oneCategory._id}>
              {oneCategory.category}
            </option>
          ))}
        </select>
        <button>edit restaurant</button>
        <p className="error">{error}</p>
      </form>
    </div>
  );
}

export default EditRestaurant