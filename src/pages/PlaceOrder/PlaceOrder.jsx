import React, { useContext, useState } from "react";
import "./PlaceOrder.css";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import { calculateCartTotals } from "../../util/cartUtils";
import { toast } from "react-toastify";
import { RAZORPAY_KEY } from "../../util/contants";
import { useNavigate } from "react-router-dom";
import { createOrder, deleteOrder, verifyPayment } from "../../service/orderService";
import { clearCartItems } from "../../service/cartService";

const PlaceOrder = () => {
  const { foodList, quantities, setQuantities, token } = useContext(StoreContext);
  const navigate = useNavigate();

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    address: "",
    state: "",
    city: "",
    zip: "",
  });

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    const orderData = {
      userAddress: `${data.firstName} ${data.lastName}, ${data.address}, ${data.city}, ${data.state}, ${data.zip}`,
      phoneNumber: data.phoneNumber,
      email: data.email,
      orderedItems: cartItems.map((item) => ({
        foodId: item.foodId,
        quantity: quantities[item.id],
        price: item.price * quantities[item.id],
        category: item.category,
        imageUrl: item.imageUrl,
        description: item.description,
        name: item.name,
      })),
      amount: total.toFixed(2),
      orderStatus: "Preparing",
    };

    try {
      const response = await createOrder(orderData, token);
      if (response.razorpayOrderId) {
        initiateRazorpayPayment(response);
      } else {
        toast.error("Unable to place order. Please try again.");
      }
    } catch (error) {
      toast.error("Unable to place order. Please try again.");
    }
  };

  const initiateRazorpayPayment = (order) => {
    const options = {
      key: RAZORPAY_KEY,
      amount: order.amount,
      currency: "INR",
      name: "Food Land",
      description: "Food order payment",
      order_id: order.razorpayOrderId,
      handler: verifyPaymentHandler,
      prefill: {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        contact: data.phoneNumber,
      },
      theme: { color: "#3399cc" },
      modal: { ondismiss: deleteOrderHandler },
    };
    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  const verifyPaymentHandler = async (razorpayResponse) => {
    const paymentData = {
      razorpay_payment_id: razorpayResponse.razorpay_payment_id,
      razorpay_order_id: razorpayResponse.razorpay_order_id,
      razorpay_signature: razorpayResponse.razorpay_signature,
    };
    try {
      const success = await verifyPayment(paymentData, token);
      if (success) {
        toast.success("Payment successful.");
        await clearCart();
        navigate("/myorders");
      } else {
        toast.error("Payment failed. Please try again.");
        navigate("/");
      }
    } catch (error) {
      toast.error("Payment failed. Please try again.");
    }
  };

  const deleteOrderHandler = async (orderId) => {
    try {
      await deleteOrder(orderId, token);
    } catch (error) {
      toast.error("Something went wrong. Contact support.");
    }
  };

  const clearCart = async () => {
    try {
      await clearCartItems(token, setQuantities);
    } catch (error) {
      toast.error("Error while clearing the cart.");
    }
  };

  const cartItems = foodList.filter((food) => quantities[food.id] > 0);
  const { subtotal, shipping, tax, total } = calculateCartTotals(cartItems, quantities);

  return (
    <div className="placeorder-container">
      <main>
        <div className="text-center mb-4">
          <img
            src={assets.logo2}
            alt="Logo"
            className="checkout-logo"
          />
          <h2 className="checkout-title">Checkout</h2>
        </div>
        <div className="row g-5">
          {/* Billing Form */}
          <div className="col-md-7 col-lg-8">
            <div className="billing-form">
              <h4 className="mb-3">Billing Address</h4>
              <form onSubmit={onSubmitHandler}>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <label className="form-label">First name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Omkar"
                      name="firstName"
                      value={data.firstName}
                      onChange={onChangeHandler}
                      required
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label">Last name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Kumbhar"
                      name="lastName"
                      value={data.lastName}
                      onChange={onChangeHandler}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="example@email.com"
                      name="email"
                      value={data.email}
                      onChange={onChangeHandler}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Phone</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="8956XXXXXX"
                      name="phoneNumber"
                      value={data.phoneNumber}
                      onChange={onChangeHandler}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Address</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="1234 Main St"
                      name="address"
                      value={data.address}
                      onChange={onChangeHandler}
                      required
                    />
                  </div>
                  <div className="col-md-5">
                    <label className="form-label">State</label>
                    <select
                      className="form-select"
                      name="state"
                      value={data.state}
                      onChange={onChangeHandler}
                      required>
                      <option value="">Choose...</option>
                      <option>Maharashtra</option>
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">City</label>
                    <select
                      className="form-select"
                      name="city"
                      value={data.city}
                      onChange={onChangeHandler}
                      required>
                      <option value="">Choose...</option>
                      <option>Pune</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Zip</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="411014"
                      name="zip"
                      value={data.zip}
                      onChange={onChangeHandler}
                      required
                    />
                  </div>
                </div>
                <hr className="my-4" />
                <button
                  type="submit"
                  className="checkout-btn"
                  disabled={cartItems.length === 0}>
                  Continue to Checkout
                </button>
              </form>
            </div>
          </div>

          {/* Cart Summary */}
          <div className="col-md-5 col-lg-4 order-md-last">
            <div className="cart-summary">
              <h4 className="d-flex justify-content-between align-items-center mb-3">
                <span>Your Cart</span>
                <span className="badge bg-primary rounded-pill">{cartItems.length}</span>
              </h4>
              <ul className="list-group mb-3">
                {cartItems.map((item) => (
                  <li
                    key={item.id}
                    className="list-group-item d-flex justify-content-between lh-sm">
                    <div>
                      <h6 className="my-0">{item.name}</h6>
                      <small className="text-body-secondary">Qty: {quantities[item.id]}</small>
                    </div>
                    <span className="text-body-secondary">₹{item.price * quantities[item.id]}</span>
                  </li>
                ))}
                <li className="list-group-item d-flex justify-content-between">
                  <span>Shipping</span>
                  <strong>₹{subtotal === 0 ? 0 : shipping.toFixed(2)}</strong>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span>Tax (10%)</span>
                  <strong>₹{tax.toFixed(2)}</strong>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span>Total (INR)</span>
                  <strong>₹{total.toFixed(2)}</strong>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PlaceOrder;
