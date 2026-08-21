import { Link } from "react-router-dom";
import Button from "../../ui/button";
import { formatCurrency } from "../../utils/helpers";

const fakeCart = [
  {
    pizzaId: 12,
    name: "Mediterranean",
    quantity: 2,
    unitPrice: 16,
    totalPrice: 32,
  },
  {
    pizzaId: 6,
    name: "Vegetale",
    quantity: 1,
    unitPrice: 13,
    totalPrice: 13,
  },
  {
    pizzaId: 11,
    name: "Spinach and Mushroom",
    quantity: 1,
    unitPrice: 15,
    totalPrice: 15,
  },
];

function Cart() {
  const cart = fakeCart;

  return (
    <div className="mx-auto min-h-full max-w-2xl px-4 py-6">
      <Link
        to="/menu"
        className="text-blue-400 transition-colors hover:text-blue-700"
      >
        &larr; Back to menu
      </Link>

      <h2 className="mb-6 mt-4 text-xl font-bold">Your cart, %NAME%</h2>
      <ul className="divide-y divide-stone-200">
        {fakeCart.map((Item) => {
          return (
            <li
              key={Item.pizzaId}
              className="flex items-center justify-between gap-4 py-3 text-sm"
            >
              <div className="font-semibold">
                {Item.quantity}x {Item.name}
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold">
                  {formatCurrency(Item.totalPrice)}
                </span>
                <Button>Delete</Button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to="/order/new"
          className="rounded-full bg-amber-400 px-4 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-500"
        >
          Order pizzas
        </Link>
        <button className="rounded-full border border-stone-400 px-4 py-2 transition-colors hover:bg-stone-200">
          Clear cart
        </button>
      </div>
    </div>
  );
}

export default Cart;
