import { useDispatch } from "react-redux";
import Button from "../../ui/button";
import { decreaseItemQuantity, increaseItemQuantity } from "./cartSlice";
function UpdateItemQuantity({ pizzaId, quantity }) {
  const dispatch = useDispatch();
  return (
    <div className="flex items-center gap-2">
      <Button onClick={() => dispatch(decreaseItemQuantity(pizzaId))}>-</Button>
      <span className="min-w-5 text-center font-semibold">{quantity}</span>
      <Button onClick={() => dispatch(increaseItemQuantity(pizzaId))}>+</Button>
    </div>
  );
}

export default UpdateItemQuantity;
