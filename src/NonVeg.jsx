
import './NonVeg.css';

function NonVeg() {

  const foods = [
    { name: 'Chicken Biryani', price: 180, image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400' },
    { name: 'Mutton Biryani', price: 250, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400' },
    { name: 'Chicken Curry', price: 160, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400' },
    { name: 'Fish Fry', price: 140, image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=400' },
    { name: 'Chicken 65', price: 150, image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400' },
    { name: 'Prawn Curry', price: 220, image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=400' },
    { name: 'Egg Curry', price: 100, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400' },
    { name: 'Chicken Tikka', price: 190, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400' },
    { name: 'Fish Curry', price: 170, image: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=400' },
    { name: 'Mutton Curry', price: 240, image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=400' },
    { name: 'Chicken Lollipop', price: 180, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400' },
    { name: 'Prawn Fry', price: 200, image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=400' },
    { name: 'Grilled Chicken', price: 280, image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400' },
    { name: 'Chicken Kebab', price: 170, image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400' },
    { name: 'Fish Tikka', price: 190, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400' },
    { name: 'Egg Biryani', price: 130, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400' },
    { name: 'Chicken Shawarma', price: 150, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400' },
    { name: 'Mutton Kebab', price: 230, image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400' },
    { name: 'Crab Curry', price: 260, image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=400' },
    { name: 'Chicken Fried Rice', price: 160, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400' }
  ];

  return (
    <div className="nonveg-container">

      <h1>Delicious Non-Veg Foods</h1>

      <div className="nonveg-grid">

        {foods.map((food, index) => (
          <div className="nonveg-card" key={index}>

            <img src={food.image} alt={food.name} />

            <h2>{food.name}</h2>

            <p>Price: ₹{food.price}</p>

            <button>Order Now</button>

          </div>
        ))}

      </div>
    </div>
  );
}

export default NonVeg;
