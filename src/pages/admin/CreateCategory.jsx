import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { createCategories } from "../../services/adminService";
function CreateCategory() {
  const [formData, setFormData] = useState({
    category: "",
  });

  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [categories, setCategories] = useState([]);

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }
  async function postCategory(event) {
    event.preventDefault();
    try {
      await createCategories(formData);
      navigate("/admin/category");
    } catch (err) {
      setError(err.response.data.message);
      setTimeout(() => {
        setError("");
      }, 10000);
    }
  }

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

export default CreateCategory;
