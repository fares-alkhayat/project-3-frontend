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
    <div className="admin-page">
      <p className="eyebrow">QUICK BITE CONTROL ROOM</p>
      <h1>Add a <span>category.</span></h1>
      <form className="admin-form" onSubmit={postCategory}>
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
      <p className="error">{error}</p>
    </div>
  );
}

export default CreateCategory;
