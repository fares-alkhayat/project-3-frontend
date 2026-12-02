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
export async function getMenuItems(restaurantID) {
    const response = await api.get(`/restaurants/${restaurantID}/`)
    return response.data
}

export async function getOneMenuItem(restaurantID, menuItemID){
    const response = await api.get(`/menus/${restaurantID}/${menuItemID}`)
    return response.data
}

export async function addMenuItems(restaurantID, menuItemBody){
    const response = await api.post(`/menus/${restaurantID}`, menuItemBody)
    return response.data
}

export async function editMenuItems(restaurantID, menuItemID, formData){
    const response = await api.put(`/menus/${restaurantID}/${menuItemID}`, formData)
    return response.data
}

export async function deleteMenuItems(restaurantID, menuItemID){
    const response = await api.delete(`/menus/${restaurantID}/${menuItemID}`)
    return response.data
}

export async function getReviews(restaurantID) {
    const response = await api.get(`/restaurants/${restaurantID}/review`)
    return response.data
}


export async function getOneReview(restaurantID, oneReviewID) {
    const response = await api.get(`/restaurants/${restaurantID}/${oneReviewID}`)
    return response.data
}

export async function createReview(restaurantID, reviewBody) {
    const response = await api.post(`/restaurants/${restaurantID}/review`, reviewBody)
    return response.data
}

// export async function editReview(restaurantID,oneReviewID){
//     const response = await api.put(`/restaurants/${restaurantID}/review/${oneReviewID}`)
//     return response.data
// }

// export async function deleteReview(restaurantID,oneReviewID){
//     const response = await api.delete(`/restaurants/${restaurantID}/review/${oneReviewID}`)
//     return response.data
// }
