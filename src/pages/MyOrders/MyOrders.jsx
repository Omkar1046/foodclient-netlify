import React, { useEffect, useState } from "react";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { assets } from "../../assets/assets";
import "./MyOrders.css";
import { fetchUserOrders } from "../../service/orderService";

const MyOrders = () => {
  const { token } = useContext(StoreContext);
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    const response = await fetchUserOrders(token);
    setData(response);
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className="container my-orders-page py-5">
      <h2 className="text-center fw-bold mb-4">My Orders</h2>
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <div className="card shadow-sm orders-card">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Delivery</th>
                  <th>Items</th>
                  <th>Amount</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Refresh</th>
                </tr>
              </thead>
              <tbody>
                {data.map((order, index) => (
                  <tr key={index}>
                    <td>
                      <img
                        src={assets.delivery}
                        alt="delivery"
                        className="order-delivery-img"
                      />
                    </td>
                    <td>{order.orderedItems.map((item, i) => (i === order.orderedItems.length - 1 ? `${item.name} x ${item.quantity}` : `${item.name} x ${item.quantity}, `))}</td>
                    <td className="fw-bold text-primary">₹{order.amount.toFixed(2)}</td>
                    <td>{order.orderedItems.length}</td>
                    <td>
                      <span className={`status-badge ${order.orderStatus.toLowerCase()}`}>{order.orderStatus}</span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm refresh-btn"
                        onClick={fetchOrders}>
                        <i className="bi bi-arrow-clockwise"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
