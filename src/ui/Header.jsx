import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOrder";
import Username from "../features/user/Username";
function Header() {
  return (
    <div className="flex justify-between bg-amber-400 p-3 text-xl font-bold">
      <Link to="/">Fast react pizza</Link>
      <SearchOrder />
      <Username />
    </div>
  );
}

export default Header;
