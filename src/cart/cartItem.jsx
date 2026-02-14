import { CartItemQuant } from "./cartQuantity.jsx"

export default function CartItem ({ item, addToCart, removeFromCart }) {
    return (
        <li className = "cart-item">
            <div>
                {item.image} {item.item}
            </div>
            <CartItemQuant
                item = {item}
                 addToCart = {addToCart}
                removeFromCart = {removeFromCart}
            />
        </li>
    );
}