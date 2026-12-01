import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { createRestaurant } from "../../services/restaurantService";

function CreateRestaurant() {
  const [formData, setFormData] = useState(null);
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  async function loadCategories() {
    const response = await createRestaurant();
    setCategories(response);
  }
  useEffect(() => {
    loadCategories();
  }, []);
  console.log(categories);
  return (
    <div>
      <h1>create Your restaurant</h1>
    </div>
  );
}

export default CreateRestaurant;
