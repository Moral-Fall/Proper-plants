export default function Plant ({ plant, addToCart }) {
    return (
        <li className = "plant">
            <figure>{plant.image}</figure>
            <h3>{plant.name}</h3>
            <button onClick = {() => addToCart(plants)}>Add To Cart</button>
        </li>
    ); 
}