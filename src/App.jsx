import { useState } from "react";

const PLANTS = [
  { id: 1, image: "🌿", name: "Fern" },
  { id: 2, image: "🌵", name: "Cactus" },
  { id: 3, image: "🌻", name: "Sunflower" },
  { id: 4, image: "🍀", name: "Clover" },
  { id: 5, image: "🌺", name: "Hibiscus" },
  { id: 6, image: "🌱", name: "Sprout" },
  { id: 7, image: "🎍", name: "Bamboo" },
  { id: 8, image: "🌾", name: "Wheat" },
  { id: 9, image: "🌷", name: "Tulip" },
  { id: 10, image: "🌳", name: "Oak Tree" },
  { id: 11, image: "🌴", name: "Palm Tree" },
  { id: 12, image: "🍄", name: "Mushroom" },
  { id: 13, image: "🌹", name: "Rose" },
  { id: 14, image: "🥀", name: "Wilted Rose" },
  { id: 15, image: "🪴", name: "Potted Plant" },
];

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

  function updateCartItemQuantity(id, changeQuant) {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + changeQuant }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <div>
      <h1>Plant Shop</h1>

      <h2>Plants</h2>
      {PLANTS.map((plant) => (
        <div key={plant.id}>
          {plant.image} {plant.name}
          <button onClick={() => addToCart(plant)}>
            Add to Cart
          </button>
        </div>
      ))}

      <h2>Cart</h2>
      {cart.map((item) => (
        <div key={item.id}>
          {item.name} (x{item.quantity})
          <button onClick={() => updateCartItemQuantity(item.id, 1)}>
            +
          </button>
          <button onClick={() => updateCartItemQuantity(item.id, -1)}>
            -
          </button>
        </div>
      ))}
    </div>
  );
}