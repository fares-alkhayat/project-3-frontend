import React from 'react'
import { useState, useEffect } from 'react'
import { Link } from "react-router"
import { getAllRestaurants } from "../../services/restaurantService"


function RestaurantList() {
  const [ error, setError ] = useState (null)
  const [ restaurants, setRestaurants ] = useState ([])

  async function loadRestaurants(){
    try {
    const response = await getAllRestaurants()
    console.log(response)
    setRestaurants(response)
  }     catch (error) {
      setError(err.response.data.message) } }

  useEffect(()=>{
    loadRestaurants()
  },[])

  return (
    <div>
      <h1>All Restaurants</h1>

      {restaurants.map((oneRestaurant)=>
      <div key={oneRestaurant._id}>
        <h2>{oneRestaurant.restaurantName}</h2>
        <Link to={`/restaurants/${oneRestaurant._id}`}>See details</Link>
    </div>
  )}
</div>
)
}

export default RestaurantList