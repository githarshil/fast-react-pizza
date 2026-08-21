import { formatCurrency } from "../../utils/helpers";

function OrderItem({ item, isLoadingIngredients, ingredients }) {
  const { quantity, name, totalPrice } = item;

  return (
    <li className="flex items-center justify-between py-3 text-sm">
      <div className="flex items-center gap-2">
        <p className="font-semibold">
          <span>{quantity}&times;</span> {name}
        </p>
      </div>
      <p className="font-semibold">{formatCurrency(totalPrice)}</p>
    </li>
  );
}

export default OrderItem;
