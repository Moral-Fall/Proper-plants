export default function CartItemQuant ({item, addToCart, removeFromCart}) {
return (
        <div className = "cart-item-quantity">
            <button onClick = {() => removeFromCart(item)}>-</button>
            <span>{item.quanity}</span>
            <button onClick = {() => addToCart(item)}>+</button>
        </div>
    )
}