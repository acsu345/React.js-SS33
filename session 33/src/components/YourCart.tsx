import React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../redux/store";
import "./listProduct.css";

export default function YourCart() {
  const cart = useSelector((state: RootState) => state.cart.cart);
  const dispatch = useDispatch();

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa sản phẩm này?");
    if (confirmDelete) {
      dispatch({ type: "REMOVE_FROM_CART", payload: id });
      dispatch({
        type: "SET_NOTIFICATION",
        payload: { message: "Delete cart successfully", type: "error" },
      });
    }
  };
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <table className="cart-table">
        <thead>
          <tr>
            <th colSpan={5} className="cart-header">
              Your Cart
            </th>
          </tr>
          <tr>
            <th>STT</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cart.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ textAlign: "center" }}>
                Empty product in your cart
              </td>
            </tr>
          ) : (
            cart.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.price} USD</td>
                <td>{item.quantity}</td>
                <td>
                  <button className="update-btn">Update</button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      {cart.length > 0 && (
        <div className="cart-summary">
          <p>There are {cart.length} items in your shopping cart.</p>
          <h3>{total} USD</h3>
        </div>
      )}
      <div className="notification error">
        Delete cart successfully
      </div>
    </div>
  );
}
