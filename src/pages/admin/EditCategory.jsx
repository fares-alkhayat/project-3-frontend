import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { editCategory, getOneCategory } from "../../services/adminService";

function EditCategory() {
  const { categoryID } = useParams();
  const [formData, setFormData] = useState({
    category: "",
  });

  const navigate = useNavigate();
  const [error, setError] = useState("");
  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function loadCategory() {
    try {
      const response = await getOneCategory(categoryID);
      setFormData(response);
    } catch (err) {
      setError(err.response.data.message);
      setTimeout(() => {
        setError("");
      }, 10000);
    }
  }

  useEffect(() => {
    loadCategory();
  }, []);

  async function putCategory(event) {
    try {
      event.preventDefault();
      await editCategory(categoryID, formData);
      navigate("/admin/category");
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
      <h1>Edit <span>category.</span></h1>
      <form className="admin-form" onSubmit={putCategory}>
        <label htmlFor="category">Category :</label>
        <input
          name="category"
          id="category"
          onChange={handleChange}
          value={formData.category}
          type="text"
          required
        ></input>
        <button>Edit category</button>
      </form>
      <p className="error">{error}</p>
    </div>
  );
}

export default EditCategory;
