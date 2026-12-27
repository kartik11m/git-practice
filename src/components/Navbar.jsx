function Navbar() {
  return (
    <nav style={{
      backgroundColor: "#222",
      color: "white",
      padding: "15px",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <h2>GitHub Practice</h2>

      <div>
        <span>Home</span>
        {" | "}
        <span>About</span>
        {" | "}
        <span>Contact</span>
      </div>
    </nav>
  );
}

export default Navbar;