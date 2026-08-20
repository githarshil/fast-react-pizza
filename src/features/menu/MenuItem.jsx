import { formatCurrency } from "../../utils/helpers";
import Button from "../../ui/button";

function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;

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
            <Button>Add To Cart</Button>
          </>
        ) : (
          <p className="font-medium mt-8 ">Sold out</p>
        )}
      </div>
    </li>
  );
}

export default MenuItem;
