function FoodCard({ name, price }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "15px",
      borderRadius: "10px",
      width: "200px"
    }}>
      <h3>{name}</h3>
      <p>₦{price}</p>
      <button>Add to Cart</button>
    </div>
  )
}

export default FoodCard