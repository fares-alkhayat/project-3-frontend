import React from 'react'
import { useState, useEffect } from 'react'
import { Link } from "react-router"
import { getMenuItems } from "../../services/restaurantService"
import { getRestaurantById } from '../../services/restaurantService'

function RestaurantMenu() {
  const [ menuItems, setMenuItems ] = useState ([])

  async function loadMenu(){
    const response = await getMenuItems()
    console.log(response)
    setMenuItems(response)
  }

  useEffect(()=>{
    loadMenu()
  },[])

  return (
    <div className="restaurant-menu-page">
      <header className="page-heading">
        <p className="eyebrow">FRESH FROM THE KITCHEN</p>
        <h1>Restaurant <span>menu.</span></h1>
      </header>
      <div className="menu-grid">
      {menuItems.map((oneRestaurant, oneMenuItem)=>
      <div className="menu-card" key={oneMenuItem._id}>


        <img src={oneMenuItem.pictureUrl}></img>
        <h2>{oneRestaurant.restaurantName}</h2>
        <p>{oneMenuItem.dishName} | {oneMenuItem.price}</p>
        <Link to={`/restaurants/${oneRestaurant}/menu/${oneMenuItem._id}/edit`}>Edit Dish</Link>
        <button>Delete Dish</button>
    </div>
  )}
    </div>
    </div>
  )
}

export default RestaurantMenu