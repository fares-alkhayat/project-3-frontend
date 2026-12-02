import React from 'react'
import { useState, useEffect } from 'react'
import { Link } from "react-router"
import { getAllRestaurants } from "../services/restaurantService"

function Homepage() {
  const [ error, setError ] = useState (null)
  const [ restaurants, setRestaurants ] = useState ([])
  async function loadRestaurants(){
  try {
    const response = await getAllRestaurants()
    console.log(response)
    setRestaurants(response)
  }    catch (err) {
      setError(err.response.data.message) } }

  useEffect(()=>{
    loadRestaurants()
  },[])

  return (
    <div className="restaurant-listing-page">
      <header className="page-heading">
        <p className="eyebrow">GOOD FOOD, GOOD MOOD</p>
        <h1>Find your next <span>favorite.</span></h1>
        <p className="page-intro">The neighborhood's best bites, all in one place.</p>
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

export default Homepage