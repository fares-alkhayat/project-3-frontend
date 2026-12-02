import React from 'react'
import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import { getOneMenuItem, editMenuItems } from "../../services/restaurantService"

function EditMenuItem() {
  const [ formData, setFormData ] = useState({
    dishName: '',
    pictureUrl: '',
    price: ''
  })

  const navigate = useNavigate()
  const { menuItemID } = useParams();

  async function loadMenuItem() {
    const response = await getOneMenuItem(menuItemID);
    setFormData(response.menuItem)
  }
  
useEffect(() => {
    loadMenuItem();
  }, []);

    function handleChange(event){
      setFormData({...formData, [event.target.name]:event.target.value})
    }
  
    async function handleSubmit(event){
      event.preventDefault()

    const response = await editMenuItems(formData)
    navigate('/restaurants/:restaurantID')

    }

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

        <label htmlFor="text">Picture URL:</label>
        <input 
        type="text" 
        id="text"
        name="text"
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

        <button>Update Menu Item</button>
    </form>
    </div>
  )
}

export default EditMenuItem