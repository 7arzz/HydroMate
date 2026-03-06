function Navbar() {
  return (
    <nav
      className="navbar"
      style={{ position: "sticky", top: 0, zIndex: 1000 }}
    >
      <h2>HydroMate</h2>

      <div className="menu">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
