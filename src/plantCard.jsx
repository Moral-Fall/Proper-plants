export default function PlantCard ({plant, quanityNCart, addToCart})
    return (
        <div className="card">
        <div className="emoji" aria-hidden="true">
          {plant.image}
        </div>
    
        <div className="name">plant.name</div>
        {quanityNCart > 0 && <div className="meter">inCart:{quanityNCart}</div>}
         <button onClick={() => onAddToCart(plant)}>Add to cart</button>
      </div>
    );
