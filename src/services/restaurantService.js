import api from "./api"

export async function createRestaurant(restaurantBody) {
    const response = await api.post('/restaurants', restaurantBody)
}

export async function getAllRestaurants() {
    const response = await api.get('/restaurants',)
    return response.data
}

export async function getRestaurantById(restaurantID) {
    const response = await api.get(`/restaurants/${restaurantID}`)
    return response.data
}

export async function updateRestaurantById(restaurantID, restaurantBody) {
    const response = await api.put(`/restaurants/${restaurantID}`, restaurantBody)
    return response.data
}

export async function deleteRestaurantById(restaurantID) {
    const response = await api.delete(`/restaurants/${restaurantID}`)
    return response.data
}

export async function getAllCategory() {
    const response = await api.get('/restaurants/category')
    return response.data
}