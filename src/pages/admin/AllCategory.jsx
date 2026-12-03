import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { getAllCategory } from "../../services/restaurantService";
import { deleteCategory } from "../../services/adminService";
function AllCategory() {
  const [error, setError] = useState("");
  const [category, setCategories] = useState([]);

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

  async function deletes(cate) {
    try {
      await deleteCategory(cate);
      loadCategories();
    } catch (err) {
      console.log(err.response.data.message);
      setError(err.response.data.message);
      setTimeout(() => {
        setError("");
      }, 10000);
    }
  }
  return (
    <div className="admin-page">
      <p className="eyebrow">QUICK BITE CONTROL ROOM</p>
      <h1>Food <span>categories.</span></h1>
      {category.length > 0 ? (
        <div className="admin-card-grid">
          {category.map(
            (oneCategory) => (
              <div className="admin-card" key={oneCategory._id}>
                <h2>{oneCategory.category}</h2>
                <button className="danger-button" onClick={() => deletes(oneCategory._id)}>
                  Delete category
                </button>
                <Link className="action-link" to={`/edit/category/${oneCategory._id}`}>
                  Edit category
                </Link>
              </div>
            ),
            [],
          )}
        </div>
      ) : (
        <p>No categories to show</p>
      )}
      <p className="error">{error}</p>
    </div>
  );
}

export default AllCategory;
