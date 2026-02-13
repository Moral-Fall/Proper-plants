import { Plant } from "./plant.jsx"

import ".plants.css"

export default function ({ plants, addToCart }) {
    return (
        <section className = "plants">
            <h2>Plants</h2>
                <ul>
                    {plants.map((plant) => (
                        <plant 
                            key = {plant.id} 
                            plant = {plant} 
                            addToCart = {addToCart} 
                        />
                    ))}
                </ul>
        </section>
    )
}