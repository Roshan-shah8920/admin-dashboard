// AddProduct.jsx
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    discount: "",
    category: "",
    sizes: [],
    image: null,
  });

  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, files, checked } = e.target;

    if (type === "file") {
      setProduct({ ...product, image: files[0] });
      setPreview(URL.createObjectURL(files[0]));
    } else if (type === "checkbox") {
      if (checked) {
        setProduct({ ...product, sizes: [...product.sizes, value] });
      } else {
        setProduct({
          ...product,
          sizes: product.sizes.filter((size) => size !== value),
        });
      }
    } else {
      setProduct({ ...product, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", product.name);
    formData.append("description", product.description);
    formData.append("price", product.price);
    formData.append("discount", product.discount);
    formData.append("category", product.category);
    formData.append("sizes", product.sizes);
    formData.append("image", product.image);

    fetch("http://localhost:8000/api/products", {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then(() => {
        alert("Product added successfully!");
        setProduct({
          name: "",
          description: "",
          price: "",
          discount: "",
          category: "",
          sizes: [],
          image: null,
        });
        setPreview(null);
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="container my-5">
      <div className="card shadow-lg">
        <div className="card-body">
          <h2 className="card-title text-center mb-4">🛍️ Add New Product</h2>
          <form onSubmit={handleSubmit}>
            {/* Product Name */}
            <div className="mb-3">
              <label className="form-label">Product Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter product name"
                name="name"
                value={product.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Description */}
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                rows="4"
                placeholder="Enter product description"
                name="description"
                value={product.description}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            {/* Price & Discount */}
            <div className="row mb-3">
              <div className="col-md-6 mb-3 mb-md-0">
                <label className="form-label">Price</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter price"
                  name="price"
                  value={product.price}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Discount (%)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter discount"
                  name="discount"
                  value={product.discount}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Category */}
            <div className="mb-3">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                name="category"
                value={product.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Kids">Kids</option>
                <option value="Accessories">Accessories</option>
              </select>
            </div>

            {/* Sizes */}
            {/* <div className="mb-3">
              <label className="form-label">Sizes</label>
              <div className="d-flex gap-3 flex-wrap mt-2">
                {["S", "M", "L", "XL"].map((size) => (
                  <div className="form-check" key={size}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value={size}
                      name="sizes"
                      checked={product.sizes.includes(size)}
                      onChange={handleChange}
                      id={`size-${size}`}
                    />
                    <label className="form-check-label" htmlFor={`size-${size}`}>
                      {size}
                    </label>
                  </div>
                ))}
              </div>
            </div> */}

            {/* Image Upload */}
            <div className="mb-3">
              <label className="form-label">Product Image</label>
              <input
                type="file"
                className="form-control"
                accept="image/*"
                name="image"
                onChange={handleChange}
                required
              />
              {preview && (
                <div className="mt-3">
                  <img
                    src={preview}
                    alt="Preview"
                    className="img-thumbnail"
                    style={{ maxWidth: "200px", maxHeight: "200px" }}
                  />
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button type="submit" className="btn btn-success w-100 py-2">
              Add Product
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
