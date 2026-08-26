import { formatCurrency } from "../../utils/helpers";
import Button from "../../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { addItem, deleteItem, getCart } from "../cart/cartSlice";
import UpdateItemQuantity from "../cart/updateItemQuantity";

function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;
  const dispatch = useDispatch();
  const cartItem = useSelector((state) =>
    getCart(state).find((item) => item.pizzaId === id),
  );
  const isInCart = useSelector((state) =>
    getCart(state).some((item) => item.pizzaId === id),
  );
  const handleAdd = function () {
    const newItem = {
      pizzaId: id,
      name,
      quantity: 1,
      unitPrice,
      totalPrice: unitPrice,
    };
    dispatch(addItem(newItem));
  };

  return (
    <li className="flex flex-col text-center m-4 h-full ">
      {!soldOut ? (
        <>
          <img
            className="mx-auto rounded-2xl mb-1 w-full h-40 object-cover"
            src={imageUrl}
            alt={name}
          />
        </>
      ) : (
        <img
          className="mx-auto rounded-2xl mb-1 w-full h-40 object-cover opacity-50"
          src={imageUrl}
          alt={name}
        />
      )}

      <div className="flex flex-col">
        <p className="font-medium">{name}</p>
        <p className="text-sm text-gray-600">{ingredients.join(", ")}</p>

        {!soldOut ? (
          <>
            <p className="mt-1">{formatCurrency(unitPrice)}</p>
            <div className="flex justify-center gap-2">
              <Button onClick={handleAdd}>Add To Cart</Button>
              {isInCart && (
                <UpdateItemQuantity pizzaId={id} quantity={cartItem.quantity} />
              )}
              {isInCart && (
                <Button onClick={() => dispatch(deleteItem(id))}>Delete</Button>
              )}
            </div>
          </>
        ) : (
          <p className="font-medium mt-8 ">Sold out</p>
        )}
      </div>
    </li>
  );
}

export default MenuItem;
