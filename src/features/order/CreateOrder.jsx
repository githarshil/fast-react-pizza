import { useState } from "react";
import Button from "../../ui/button";

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str,
  );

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

function CreateOrder() {
  // const [withPriority, setWithPriority] = useState(false);
  const cart = fakeCart;

  return (
    <div className="px-4 py-6">
      <h2 className="text-xl font-semibold mb-1.5">
        Ready to order? Let's go!
      </h2>

      <form className=" text-center">
        <div className="mb-5 flex flex-col items-center gap-2">
          <label>First Name</label>
          <input
            type="text"
            name="customer"
            required
            className="outline-1 outline-gray-800 focus:outline-amber-400 transition-colors duration-300 bg-gray-200 rounded-2xl pl-2.5 p-0.5"
          />
        </div>

        <div className="mb-5 gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Phone number</label>
          <div>
            <input
              type="tel"
              name="phone"
              required
              className="outline-1 outline-gray-800 focus:outline-amber-400 transition-colors duration-300 bg-gray-200 rounded-2xl pl-2.5 p-0.5"
            />
          </div>
        </div>

        <div className="mb-5 gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Address</label>
          <div className="">
            <input
              type="text"
              name="address"
              required
              className="outline-1 outline-gray-800 focus:outline-amber-400 transition-colors duration-300 bg-gray-200 rounded-2xl pl-2.5 p-0.5"
            />
          </div>
        </div>

        <div className="m-4">
          <input
            className="mr-2 h-4 w-4 accent-amber-400 align-middle focus:outline-none focus:ring-2 focus:ring-amber-300"
            type="checkbox"
            name="priority"
            id="priority"
            // value={withPriority}
            // onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority">Want to yo give your order priority?</label>
        </div>

        <div>
          <Button>Order Now</Button>
        </div>
      </form>
    </div>
  );
}

export default CreateOrder;
