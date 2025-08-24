import React, { useState } from "react";
import { FaUser, FaShoppingCart, FaBox, FaStar, FaSearch } from "react-icons/fa";

const Dashboard = () => {
  // Dummy Table Data with Images
  const [data] = useState([
    { id: 1, product: "iPhone 15", category: "Mobile", brand: "Apple", price: "$999", orders: 120, sales: "$119,880", image: "https://via.placeholder.com/50x50?text=iPhone" },
    { id: 2, product: "Galaxy S23", category: "Mobile", brand: "Samsung", price: "$899", orders: 90, sales: "$80,910", image: "https://via.placeholder.com/50x50?text=Samsung" },
    { id: 3, product: "MacBook Pro", category: "Laptop", brand: "Apple", price: "$1999", orders: 40, sales: "$79,960", image: "https://via.placeholder.com/50x50?text=MacBook" },
    { id: 4, product: "ThinkPad X1", category: "Laptop", brand: "Lenovo", price: "$1499", orders: 30, sales: "$44,970", image: "https://via.placeholder.com/50x50?text=Lenovo" },
    { id: 5, product: "Sony WH-1000XM5", category: "Headphones", brand: "Sony", price: "$399", orders: 150, sales: "$59,850", image: "https://via.placeholder.com/50x50?text=Sony" },
    { id: 6, product: "iPad Pro", category: "Tablet", brand: "Apple", price: "$1099", orders: 70, sales: "$76,930", image: "https://via.placeholder.com/50x50?text=iPad" },
    { id: 7, product: "AirPods Pro", category: "Earbuds", brand: "Apple", price: "$249", orders: 200, sales: "$49,800", image: "https://via.placeholder.com/50x50?text=AirPods" },
    { id: 8, product: "OnePlus 11", category: "Mobile", brand: "OnePlus", price: "$699", orders: 85, sales: "$59,415", image: "https://via.placeholder.com/50x50?text=OnePlus" },
  ]);

  // Search State
  const [search, setSearch] = useState("");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  // Filter by search
  const filteredData = data.filter((item) =>
    item.product.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase()) ||
    item.brand.toLowerCase().includes(search.toLowerCase())
  );

  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;
  const records = filteredData.slice(firstIndex, lastIndex);
  const npage = Math.ceil(filteredData.length / recordsPerPage);

  const nextPage = () => {
    if (currentPage < npage) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="right-content w-100">
      {/* --- Top Cards --- */}
      <div className="dashboard-grid">
        <div className="dashboardBox users">
          <div className="top"><h4>Total Users</h4><FaUser className="icon" /></div>
          <h2>277</h2>
        </div>
        <div className="dashboardBox orders">
          <div className="top"><h4>Total Orders</h4><FaShoppingCart className="icon" /></div>
          <h2>338</h2>
        </div>
        <div className="dashboardBox products">
          <div className="top"><h4>Total Products</h4><FaBox className="icon" /></div>
          <h2>557</h2>
        </div>
        <div className="dashboardBox reviews">
          <div className="top"><h4>Total Reviews</h4><FaStar className="icon" /></div>
          <h2>166</h2>
        </div>
        <div className="dashboardBox sales">
          <div className="top"><h4>Total Sales</h4><span className="menu">...</span></div>
          <h2>$3,787,681.00 <span className="success">40.63%</span></h2>
          <p>$3,578.90 in last month</p>
          <div className="chart-placeholder">📈 Chart</div>
        </div>
      </div>

      {/* --- Table Section --- */}
      <div className="table-section">
        <div className="table-header">
          <h3>Product List</h3>
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search product, category, brand..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table>
            <thead style={{ backgroundColor: "#4CAF50", color: "white" }} >
              <tr>
                <th>ID</th>
                <th>Product</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Orders</th>
                <th>Sales</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {records.length > 0 ? (
                records.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td className="product-cell">
                      <img src={item.image} alt={item.product} className="product-img" />
                      <span>{item.product}</span>
                    </td>
                    <td>{item.category}</td>
                    <td>{item.brand}</td>
                    <td>{item.price}</td>
                    <td>{item.orders}</td>
                    <td>{item.sales}</td>
                    <td>
                      <button className="btn btn-edit">Edit</button>
                      <button className="btn btn-delete">Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center" }}>
                    No matching records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination">
          <button onClick={prevPage} disabled={currentPage === 1}>Prev</button>
          <span>Page {currentPage} of {npage || 1}</span>
          <button onClick={nextPage} disabled={currentPage === npage}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
