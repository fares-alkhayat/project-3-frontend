import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { getAllCategory } from "../../services/restaurantService";
import { editCategory, deleteCategory } from "../../services/adminService";

function EditCategory() {
  const [formData, setFormData] = useState({
    category: "",
  });

  const navigate = useNavigate();
  const [error, setError] = useState("");

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }
  async function postCategory() {
    try {
      await createCategories(formData);
      navigate("/category");
    } catch (err) {
      setError(err.response.data.message);
      setTimeout(() => {
        setError("");
      }, 10000);
    }
  }
  return (
    <div>
      <h1>create a category</h1>
      <form onSubmit={postCategory}>
        <label htmlFor="category">Category :</label>
        <input
          name="category"
          id="category"
          onChange={handleChange}
          value={formData.category}
          type="text"
          required
        ></input>
        <button>Create category</button>
      </form>
      <p>{error}</p>
    </div>
  );
}

export default EditCategory;
