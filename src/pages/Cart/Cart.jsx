
import { useEffect, useState } from "react"
import { getCart } from "../../services/cartService"


function Cart() {
  const [cart, setCart] = useState()

  async function loadCart() {
    const response = await getCart()
    setCart(response)
  }


  useEffect(() => {
    loadCart()
  }, [])

  return (
    <div className="cart-page">
      <p className="eyebrow">YOUR GOOD STUFF</p>
      <h1>Your <span>cart.</span></h1>
      {cart && cart.menuItem && cart.menuItem.map((oneMenuItem) =>
        <div className="cart-item" key={oneMenuItem._id}>
          <img src={oneMenuItem.pictureUrl}></img>
          <p>Name: {oneMenuItem.dishName}</p>
          <p>Price: {oneMenuItem.price}</p>
        </div>
      )}
    </div>
  )
}

export default Cart