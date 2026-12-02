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
    <div>
      <h1>All categories</h1>
      {category.length > 0 ? (
        <>
          {category.map(
            (oneCategory) => (
              <div key={oneCategory._id}>
                <p>category name : {oneCategory.category}</p>
                <button
                  onClick={() => {
                    deletes(oneCategory._id);
                  }}
                >
                  Delete category
                </button>
                <Link to={`/edit/category/${oneCategory._id}`}>
                  Edit category
                </Link>
              </div>
            ),
            [],
          )}
        </>
      ) : (
        <p>No categories to show</p>
      )}
    </div>
  );
}

export default AllCategory;
