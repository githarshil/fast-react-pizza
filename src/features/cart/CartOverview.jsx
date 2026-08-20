import { Link } from "react-router-dom";

function CartOverview() {
  return (
    <div className="bg-stone-900 flex items-center uppercase justify-between p-4 text-amber-50 text-l">
      <p className="space-x-4">
        <span>23 pizzas</span>
        <span>$23.45</span>
      </p>
      <Link to="/cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
