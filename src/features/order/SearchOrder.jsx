import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

function SearchOrder() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  function handleSubmit(e) {
    e.preventDefault();
    if (!query) {
      return;
    }
    navigate(`/order/${query}`);
    setQuery("");
  }
  return (
    <div>
      <form onSubmit={handleSubmit} className="bg-amber-50 rounded-sm ">
        <input
          className="text-center focus:outline-none focus:ring focus:ring-yellow-400"
          type="text"
          placeholder="Search for an Order"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>
    </div>
  );
}

export default SearchOrder;
