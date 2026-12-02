import React from 'react'
import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { addMenuItems } from "../../services/restaurantService"

function CreateMenuItem() {
  const [error, setError] = useState(null);
  const [ formData, setFormData ] = useState({
    dishName: '',
    pictureUrl: '',
    price: ''
  })

  const navigate = useNavigate()

  const { restaurantID } = useParams()
  
    function handleChange(event){
      setFormData({...formData, [event.target.name]:event.target.value})
    }
  
    async function handleSubmit(event){
      try {
      event.preventDefault()
    const response = await addMenuItems(restaurantID, formData)
    navigate(`/restaurants/${restaurantID}`)

    } catch (err) {
      setError(err.response.data.message);
    }}

  return (
    <div>

    <h1>Create Menu Item</h1>

      <form onSubmit={handleSubmit}>

        <label htmlFor="title">Dish Name:</label>
        <input 
        type="text" 
        id="dishName"
        name="dishName"
        value={formData.dishName}
        onChange={handleChange}
        />

        <label htmlFor="pictureUrl">Picture URL:</label>
        <input 
        type="text" 
        id="pictureUrl"
        name="pictureUrl"
        value={formData.pictureUrl}
        onChange={handleChange}
        />

        <label htmlFor="text">Price:</label>
        <input 
        type="text" 
        id="price"
        name="price"
        value={formData.price}
        onChange={handleChange}
        />

        <button>Create Menu Item</button>
    </form>
    </div>
  )
}

export default CreateMenuItem