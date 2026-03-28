function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px",
      background: "#111",
      color: "#fff"
    }}>
      <h2>Foodie</h2>
      <div>
        <span style={{marginRight: "15px"}}>Home</span>
        <span>Cart</span>
      </div>
    </nav>
  )
}

export default Navbar