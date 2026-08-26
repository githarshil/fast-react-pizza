import { Link } from "react-router-dom";
import Button from "../../ui/button";
import { formatCurrency } from "../../utils/helpers";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, deleteItem, getCart } from "./cartSlice";
import EmptyCart from "./EmptyCart";
import UpdateItemQuantity from "./updateItemQuantity";

function Cart() {
  const cart = useSelector(getCart);
  const username = useSelector((store) => store.user.username);
  const dispatch = useDispatch();
  if (!cart.length) return <EmptyCart />;
  return (
    <div className="mx-auto min-h-full max-w-2xl px-4 py-6">
      <Link
        to="/menu"
        className="text-blue-400 transition-colors hover:text-blue-700"
      >
        &larr; Back to menu
      </Link>

      <h2 className="mb-6 mt-4 text-xl font-bold">Your cart, {username}</h2>
      <ul className="divide-y divide-stone-200">
        {cart.map((Item) => {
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
                <UpdateItemQuantity
                  pizzaId={Item.pizzaId}
                  quantity={Item.quantity}
                />
                <Button onClick={() => dispatch(deleteItem(Item.pizzaId))}>
                  Delete
                </Button>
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
        <button
          onClick={() => {
            dispatch(clearCart());
          }}
          className="rounded-full border border-stone-400 px-4 py-2 transition-colors hover:bg-stone-200"
        >
          Clear cart
        </button>
      </div>
    </div>
  );
}

export default Cart;
