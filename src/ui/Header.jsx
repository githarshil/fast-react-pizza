import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOrder";
function Header() {
  return (
    <div className="flex justify-between bg-amber-400 p-3 text-xl font-bold">
      <Link to="/">Fast react pizza</Link>
      <SearchOrder />
      <p>harshil</p>
    </div>
  );
}

export default Header;
