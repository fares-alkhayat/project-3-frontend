import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  createRestaurant,
  getAllCategory,
} from "../../services/restaurantService";

function CreateRestaurant() {
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    restaurantName: "",
    location: "",
    pictureUrl: "",
  });
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  async function loadCategories() {
    try {
      const response = await getAllCategory();
      setCategories(response);
    } catch (err) {
      setError(err.response.data.message);
      setTimeout(() => {
        setError("");
      }, 10000);
    }
  }
  useEffect(() => {
    loadCategories();
  }, []);

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    try {
      event.preventDefault();
      const response = await createRestaurant(formData);
      navigate("/");
    } catch (err) {
      setError(err.response.data.message);
      setTimeout(() => {
        setError("");
      }, 10000);
    }
  }
  return (
    <div className="restaurant-form-page">
      <header className="page-heading">
        <p className="eyebrow">PUT YOUR PLACE ON THE MAP</p>
        <h1>Create a <span>restaurant.</span></h1>
        <p className="page-intro">Tell everyone where the good stuff is happening.</p>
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
        <select required onChange={handleChange} name="category" id="category">
          <option value={""}>---------------</option>
          {categories.map((oneCategory) => (
            <option value={oneCategory._id} key={oneCategory._id}>
              {oneCategory.category}
            </option>
          ))}
        </select>
        <button>Create restaurant</button>
        <p className="error">{error}</p>
      </form>
    </div>
  );
}

export default CreateRestaurant;
