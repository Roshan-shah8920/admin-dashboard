import React, { useState, useEffect } from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard/Dashboard";
import ProductDetails from "./pages/ProductDetails";
import AddProduct from "./pages/AddProduct";
import ProductList from "./pages/ProductList";
import AdminLogin from "./pages/AdminLogin";

const App = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 992);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <BrowserRouter>
      {/* Header */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100 }}>
        <Header />
      </div>

      {/* Sidebar */}
      <Sidebar
        topOffset={80} // Header height
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        isDesktop={isDesktop}
      />

      {/* Page Content */}
      <div
        style={{
          marginTop: "80px", // Header height
          marginLeft: isDesktop ? "260px" : "0", // Sidebar width
          transition: "margin-left 0.3s",
          padding: "20px",
          minHeight: "100vh",
          background: "#f3f4f6",
        }}
      >
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products-list" element={<ProductList/>} />
          <Route path="/add/products" element={<AddProduct/>} />
          <Route path="/products/details" element={<ProductDetails/>} />
          <Route path="/categories" element={<h2>Categories Page</h2>} />
          <Route path="/orders" element={<h2>Orders Page</h2>} />
          <Route path="/admin-login" element={<AdminLogin/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
