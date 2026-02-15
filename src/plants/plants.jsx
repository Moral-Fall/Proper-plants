import { Plant } from "./plant.jsx"

import ".plants.css"

export default function PlantList ({ plants, addToCart }) {
    return (
        <section className = "plants">
            <h2>Plants</h2>
                <ul>
                    {plants.map((plant) => (
                        <Plant 
                            key = {plant.id} 
                            plant = {plant} 
                            addToCart = {addToCart} 
                        />
                    ))}
                </ul>
        </section>
    )
}