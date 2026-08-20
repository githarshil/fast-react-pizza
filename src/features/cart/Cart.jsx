import { Link } from "react-router-dom";
import Button from "../../ui/button";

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
    <div className="m-0.5">
      <Link to="/menu" className="text-blue-400 hover:text-blue-700">
        &larr; Back to menu
      </Link>

      <h2 className="m-1.5">Your cart, %NAME%</h2>
      <ul className="m-2.5">
        {fakeCart.map((Item) => {
          return (
            <li
              key={Item.pizzaId}
              className="mb-2 flex justify-between border-b-1 border-gray-400 pb-2"
            >
              <div>
                {Item.quantity}x {Item.name}
              </div>
              <div>
                {Item.totalPrice} <Button>Delete</Button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="m-1.5">
        {/* video */}
        <Link to="/order/new">Order pizzas</Link>
        <button>Clear cart</button>
      </div>
    </div>
  );
}

export default Cart;
