import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty
} from "../features/cart/cartSlice";
import { Link } from "react-router-dom";
import { selectCartTotal } from "../features/cart/cartSelectors";

function Cart() {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const total = useSelector(selectCartTotal);

  if (!items.length)
  return (
    <div className="text-center mt-20">
      <h2 className="text-2xl font-semibold">Your Cart is Empty 🛒</h2>
      <Link
        to="/"
        className="bg-blue-600 text-white px-6 py-2 rounded mt-6 inline-block"
      >
        Continue Shopping
      </Link>
    </div>
  );

  return (
    <>
      {items.map((item) => (
        <div key={item.id} className="flex justify-between border p-4 mb-4">
          <div>
            <h2>{item.title}</h2>
            <p>₹{item.price}</p>
          </div>

          <div className="flex gap-2 items-center">
            <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
            <button
              className="text-red-600"
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <h2 className="text-xl font-bold">Total: ₹{total}</h2>

      <Link
        to="/checkout"
        className="bg-green-600 text-white px-4 py-2 rounded mt-4 inline-block"
      >
        Proceed to Checkout
      </Link>
    </>
  );
}

export default Cart;