import React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../redux/store";
import "./listProduct.css";
import YourCart from "./YourCart";

export default function ListProduct() {
  const products = useSelector((state: RootState) => state.products.products);
  const dispatch = useDispatch();

  const handleAddToCart = (product: any) => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };



  return (
    <div className="container">
      <div className="product-container">
        <h3 className="header">List Products</h3>
        {products.map((p) => (
          <div key={p.id} className="product-item">
            <img src={p.image} alt={p.name} className="product-img" />
            <div className="product-info">
              <h4>{p.name}</h4>
              <p>{p.description}</p>
              <p>Stock: {p.stock}</p>
            </div>
            <div className="product-actions">
              <button className="price" onClick={() => handleAddToCart(p)}>
                {p.price} USD
              </button>
            </div>
          </div>
        ))}
      </div>
      <YourCart/>
    </div>
  );
}
