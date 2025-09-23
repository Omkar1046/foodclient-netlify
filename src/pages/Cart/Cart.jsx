import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import "./Cart.css";
import { Link, useNavigate } from "react-router-dom";
import { calculateCartTotals } from "../../util/cartUtils";

const Cart = () => {
  const navigate = useNavigate();
  const { foodList, increaseQty, decreaseQty, quantities, removeFromCart } = useContext(StoreContext);

  // cart items
  const cartItems = foodList.filter((food) => quantities[food.id] > 0);

  // totals
  const { subtotal, shipping, tax, total } = calculateCartTotals(cartItems, quantities);

  return (
    <div className="container py-5 cart-page">
      <h1 className="mb-5 text-center fw-bold">Your Food Cart</h1>
      <div className="row">
        {/* Left - Cart Items */}
        <div className="col-lg-8">
          {cartItems.length === 0 ? (
            <p className="empty-cart text-muted">Your cart is empty.</p>
          ) : (
            <div className="card cart-items-card mb-4 shadow-sm">
              <div className="card-body">
                {cartItems.map((food) => (
                  <div
                    key={food.id}
                    className="row cart-item align-items-center mb-3">
                    <div className="col-md-3 text-center">
                      <img
                        src={food.imageUrl}
                        alt={food.name}
                        className="img-fluid rounded cart-item-img"
                      />
                    </div>
                    <div className="col-md-5">
                      <h5 className="fw-bold">{food.name}</h5>
                      <p className="text-muted small mb-0">Category: {food.category}</p>
                    </div>
                    <div className="col-md-2 text-center">
                      <div className="quantity-control d-flex align-items-center justify-content-center">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => decreaseQty(food.id)}>
                          -
                        </button>
                        <input
                          type="text"
                          className="form-control form-control-sm text-center mx-1 quantity-input"
                          value={quantities[food.id]}
                          readOnly
                        />
                        <button
                          className="btn btn-sm btn-outline-success"
                          onClick={() => increaseQty(food.id)}>
                          +
                        </button>
                      </div>
                    </div>
                    <div className="col-md-2 text-end">
                      <p className="fw-bold text-primary mb-1">₹{(food.price * quantities[food.id]).toFixed(2)}</p>
                      <button
                        className="btn btn-sm btn-outline-danger remove-btn"
                        onClick={() => removeFromCart(food.id)}>
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                    <hr className="mt-3" />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="text-start mb-4">
            <Link
              to="/"
              className="btn btn-outline-primary continue-btn">
              <i className="bi bi-arrow-left me-2"></i>Continue Shopping
            </Link>
          </div>
        </div>

        {/* Right - Order Summary */}
        <div className="col-lg-4">
          <div className="card cart-summary shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-4 fw-bold">Order Summary</h5>
              <div className="d-flex justify-content-between mb-3">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Shipping</span>
                <span>₹{subtotal === 0 ? 0.0 : shipping.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Tax</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-4 total-row">
                <strong>Total</strong>
                <strong>₹{subtotal === 0 ? 0.0 : total.toFixed(2)}</strong>
              </div>
              <button
                className="btn btn-primary w-100 checkout-btn"
                disabled={cartItems.length === 0}
                onClick={() => navigate("/order")}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
