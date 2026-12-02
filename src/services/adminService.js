import api from './api'

async function getAllRestaurants() {
    const response = await api.get(`admin/restaurants`)
    return response.data
}

async function getAllUsers() {
    const response = await api.get(`admin/users`)
    return response.data
}


async function approveRestaurant(restaurantID) {
    const response = await api.put(`/admin/approve/${restaurantID}`)
    return response.data
}

async function disApproveRestaurant(restaurantID) {
    const response = await api.put(`/admin/disapprove/${restaurantID}`)
    return response.data
}

async function deleteUser(userID) {
    const response = await api.put(`/admin/delete/${userID}`)
    return response.data
}

async function restoreUser(userID) {
    const response = await api.put(`/admin/restore/${userID}`)
    return response.data
}

async function createCategories(categoryBody) {
    const response = await api.post('/category', categoryBody)
    return response.data
}

async function editCategory(categoryID, categoryBody) {
    const response = await api.put(`/category/${categoryID}`, categoryBody)
    return response.data
}
async function deleteCategory(categoryID) {
    const response = await api.delete(`/category/${categoryID}`)
    return response.data
}

async function getOneCategory(categoryID) {
    const response = await api.get(`/category/${categoryID}`)
    return response.data
}

export {
    deleteUser,
    restoreUser,
    getAllRestaurants,
    getAllUsers,
    approveRestaurant,
    disApproveRestaurant,
    createCategories,
    editCategory,
    deleteCategory,
    getOneCategory
}