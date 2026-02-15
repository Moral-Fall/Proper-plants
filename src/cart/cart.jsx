import  { CartItem } from "./cartItem.jsx"

import "./cart.css"

export default function Cart ({cart, addToCart, removeFromCart}) {
    return (
        <section className = "cart">
            <h2>Cart</h2>
            {Cart.length === 0 ? (
                <p>Your Cart Is Empty!</p>
            ) : ( 
          <>
            <ul>
                {cart.map((item) => (
                    <CartItem
                        key={item.id}
                        item={item}
                        addToCart={addToCart}
                        removeFromCart={removeFromCart}
                    />  
                ))}
            </ul>
        </>
    )}
    </section>
    );
}