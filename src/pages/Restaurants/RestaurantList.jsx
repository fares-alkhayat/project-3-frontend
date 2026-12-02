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
    <div className="restaurant-listing-page">
      <header className="page-heading">
        <p className="eyebrow">THE GOOD STUFF</p>
        <h1>All <span>restaurants.</span></h1>
        <p className="page-intro">Pick a place. Find a dish. Make it a night.</p>
      </header>

      <div className="restaurant-grid">
        {restaurants.map((oneRestaurant)=>
          <div className="restaurant-card" key={oneRestaurant._id}>
            <h2>{oneRestaurant.restaurantName}</h2>
            <Link to={`/restaurants/${oneRestaurant._id}`}>See details <span aria-hidden="true">↗</span></Link>
          </div>
        )}
      </div>
</div>
)
}

export default RestaurantList