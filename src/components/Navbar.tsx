import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    navigate(`/search?query=${query}`);
  }

  return (
    <nav style={{ padding: "10px", background: "#ffe8c6" }}>
      <Link to="/">Home</Link> | <Link to="/favorites">Favorites</Link>

      <form onSubmit={handleSubmit} style={{ display: "inline-block", marginLeft: 20 }}>
        <input
          type="text"
          placeholder="Search recipes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </nav>
  );
}

export default Navbar;