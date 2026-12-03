import React from 'react'
import { useState, useEffect } from "react";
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
  const { restaurantID } = useParams();

  async function loadMenuItem() {
    const response = await getOneMenuItem(restaurantID, menuItemID);
    console.log('load item', response)
    setFormData(response)
  }
  
useEffect(() => {
    loadMenuItem();
  }, []);

    function handleChange(event){
      setFormData({...formData, [event.target.name]:event.target.value})
    }
  
    async function handleSubmit(event){
      event.preventDefault()
      console.log('attemting to submit')
    const response = await editMenuItems(restaurantID, menuItemID, formData)
    navigate(`/restaurants/${restaurantID}`)

    }

  return (
    <div className="menu-form-page">
      <header className="page-heading">
        <p className="eyebrow">MAKE IT JUST RIGHT</p>
        <h1>Edit a <span>menu item.</span></h1>
        <p className="page-intro">Refresh the details for this dish.</p>
      </header>

      <form className="menu-form" onSubmit={handleSubmit}>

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