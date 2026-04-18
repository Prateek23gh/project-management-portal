function Navbar() {
  const logout = () => {
    localStorage.clear();
    window.location = "/";
  };

  return (
    <div style={{ background: "#333", color: "white", padding: "10px" }}>
      <span>Project Portal</span>
      <button onClick={logout} style={{ marginLeft: "20px" }}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;