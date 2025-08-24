import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const products = [
  { id: 1, name: "Product A", price: 1000, discount: 10 },
  { id: 2, name: "Product B", price: 1500, discount: 20 },
  { id: 3, name: "Product C", price: 2000, discount: 5 },
];

const ProductList = () => {
  const totalProducts = products.length;

  return (
    <div className="container mt-5">
      {/* Total Products Card */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card text-white bg-primary">
            <div className="card-body">
              <h5 className="card-title">Total Products</h5>
              <p className="card-text" style={{ fontSize: "1.5rem" }}>{totalProducts}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="row">
        <div className="col-12">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Product Name</th>
                <th>Original Price</th>
                <th>Discount (%)</th>
                <th>Final Price</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, index) => {
                const finalPrice = product.price - (product.price * product.discount) / 100;
                return (
                  <tr key={product.id}>
                    <td>{index + 1}</td>
                    <td>{product.name}</td>
                    <td>₹{product.price}</td>
                    <td>{product.discount}%</td>
                    <td>₹{finalPrice}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
