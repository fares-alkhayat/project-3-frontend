
import { useEffect, useState } from "react"
import { getCart } from "../../services/cartService"

function Cart() {
  const [cart, setCart] = useState(null)

  async function loadCart() {
    const response = await getCart()
    setCart(response)
  }

  useEffect(() => {
    loadCart()
  }, [])

  return (
    <div>
      <h1>Cart</h1>
      {cart && cart.menuItem && cart.menuItem.map((oneMenuItem) =>
        <div key={oneMenuItem._id}>
          <img src={oneMenuItem.pictureUrl}></img>
          <p>Name: {oneMenuItem.dishName}</p>
          <p>Price: {oneMenuItem.price}</p>
        </div>
      )}
    </div>
  )
}

export default Cart