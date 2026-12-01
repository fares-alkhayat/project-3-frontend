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
    <div>
      {menuItems.map((oneRestaurant, oneMenuItem)=>
      <div key={oneMenuItem._id}>
      <h1>Restaurant Menu: {oneRestaurant.name}</h1>


        <img src={oneMenuItem.pictureUrl}></img>
        <h2>{oneRestaurant.restaurantName}</h2>
        <p>{oneMenuItem.dishName} | {oneMenuItem.price}</p>
        <Link to={`/restaurants/${oneRestaurant}/menu/${oneMenuItem._id}/edit`}>Edit Dish</Link>
        <button>Delete Dish</button>
    </div>
  )}
    </div>
  )
}

export default RestaurantMenu