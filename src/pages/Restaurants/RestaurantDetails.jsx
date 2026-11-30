import React from 'react'
import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from "react-router"
import { deleteRestaurantById, getRestaurantById } from '../../services/restaurantService'

import { useAuth } from "../../context/AuthContext"

function RestaurantDetails() {
  const [ restaurants, setRestaurants ] = useState(null)
  const [ reviews, setReviews ] = useState([])
  const [ formData, setFormData ] = useState({
    text:'',
    rating: ''})

    const { restaurantID } = useParams()

  async function loadRestaurantDetails(){
    const response = await getRestaurantById(restaurantID)
    console.log(response)
    setRestaurants(response.restaurant)
  }

    async function handleDeleteRestaurant(){
      await deleteRestaurantById(restaurantID)
      navigate('/restaurants')
    }

  const navigate = useNavigate()

  const { user } = useAuth()
  console.log(user)

    function handleChange(event){
    setFormData({...formData, [event.target.name]:event.target.value})
  }

    async function handleSubmit(event){
      event.preventDefault()

      const response = await createReview(restaurantID, formData)
      loadRestaurantDetails()
      setFormData({
        text: '',
        rating: ''
      })
    }

  useEffect(()=>{
    loadRestaurantDetails()
  },[])

  return (
    <div>
<h1>Restaurant Details</h1>
{restaurants ?
<>
<img src={restaurants.pictureUrl}></img>
<p>Name: {restaurants.restaurantName}</p>
<p>ID: {restaurants._id}</p>
<p>Owner: {restaurants._owner}</p>
<p>Location: {restaurants.location}</p>
<p>Added on: {restaurants.createdAt}</p>
<p>Updated on: {restaurants.updatedAt}</p>

        {user._id === restaurants.owner ? <>
        <button onClick={handleDeleteRestaurant}>Delete Restaurant</button>
        <Link to={`/restaurant/${restaurantID}/edit`}>Edit</Link> </> : null}

</> : null}
    </div>
)}

export default RestaurantDetails