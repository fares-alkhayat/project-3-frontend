import api from "./api";

export async function getCart() {
  const response = await api.get("/carts");
  return response.data;
}

export async function createCart(menuItemId) {
  const response = await api.post("/carts", { menuItem: menuItemId });
  return response.data;
}

export async function addToCart(menuItemId) {
  const response = await api.put("/carts", { menuItem: menuItemId });
  return response.data;
}

export async function removeFromCart(menuItemId) {
  const response = await api.delete(`/carts/${menuItemId}`);
  return response.data;
}

export async function clearCart(cartId) {
  const response = await api.delete(`/carts/${cartId}/all`);
  return response.data;
}

export async function addItemToCart(menuItemId) {
  const response = await api.put(`/carts/${menuItemId}`);
  return response.data;
}
