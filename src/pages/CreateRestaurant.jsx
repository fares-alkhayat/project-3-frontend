import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";

function CreateRestaurant() {
  const [formData, setFormData] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  return (
    <div>
      <h1>Create Your restaurant</h1>
      <form></form>
    </div>
  );
}

export default CreateRestaurant;
