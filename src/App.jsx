import PLANTS from "./data"
import { useState } from "react";
import Plants from "./components/Plants/Plants";
import Cart from "./components/Cart/Cart";


export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(plant) {
    setCart((prevCart) => {
      const found = prevCart.find((item) => item.id === plant.id);

      if (!found) {
        return [...prevCart, { ...plant, quantity: 1 }];
      }

      return prevCart.map((item) =>
        item.id === plant.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    });
  }
function changeQuantity (id, delta) {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <> 
    <h1>proper plants</h1>
      <Plants plants={PLANTS} cart={cart} onAddToCart={addToCart} />
        <Cart
         cart = {cart}
          onChnageQuanity = {changeQuantity}/>
          /</>
  );
}

  //   <> 
  //   <h1>proper plants</h1>
  //     <Plants plants={PLANTS} </figure>
  //       <Cart
  //        cart = {cart}
  //         onChnageQuanity = {changeQuantity}/>
  //         /</>
  // );