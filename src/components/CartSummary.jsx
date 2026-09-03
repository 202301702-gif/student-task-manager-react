import React from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../redux/slices/cartSlice";

function CartSummary() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="cart-box mt-4">
        <h3>Shopping Cart</h3>
        <p className="text-muted mb-0">
          Your cart is empty.
        </p>
      </div>
    );
  }

  return (
    <div className="cart-box mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">Shopping Cart</h3>

        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => dispatch(clearCart())}
        >
          Clear Cart
        </button>
      </div>

      {cartItems.map((item) => (
        <div
          key={item.id}
          className="cart-item d-flex justify-content-between align-items-center"
        >
          <div>
            <h6 className="mb-1">{item.name}</h6>

            <small className="text-muted">
              ${item.price} × {item.quantity}
            </small>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() =>
                dispatch(decreaseQuantity(item.id))
              }
            >
              -
            </button>

            <span>{item.quantity}</span>

            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() =>
                dispatch(increaseQuantity(item.id))
              }
            >
              +
            </button>

            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() =>
                dispatch(removeFromCart(item.id))
              }
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <hr />

      <div className="d-flex justify-content-between">
        <strong>Total:</strong>
        <strong>${totalPrice.toFixed(2)}</strong>
      </div>
    </div>
  );
}

export default CartSummary;