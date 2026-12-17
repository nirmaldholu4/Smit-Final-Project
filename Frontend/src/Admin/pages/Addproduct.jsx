import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import {
  FaBoxOpen,
  FaTag,
  FaRupeeSign,
  FaWarehouse,
  FaImage,
  FaListUl,
  FaPlus,
} from "react-icons/fa";

import "../ui/AddProduct.css";
import axios from "axios";

const initialForm = {
  name: "",
  price: "",
  stock: "",
  image: "",
  category: "",
};

export default function AddProduct({ onAdd }) {
  const [form, setForm] = useState(initialForm);
  const [categories, setCategories] = useState([]);

  const API = "http://localhost:3000/allcat";
  const API2 = "http://localhost:3000/addproduct";

  useEffect(() => {
    async function getData() {
      try {
        const response = await axios.get(API);

        if (response.status === 200) {
          setCategories(response.data.categories);
        }
      } catch (error) {
        console.log(error);
      }
    }

    getData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const product = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock || 0),
    };

    try {
      const response = await axios.post(API2, product);

      if (response.status === 200 || response.status === 201) {
        alert("Product Added Successfully!");

        if (onAdd) {
          onAdd(response.data);
        }

        setForm(initialForm);
      }
    } catch (error) {
      console.log(error);
      alert("Failed to add product!");
    }
  };

  return (
    <div className="add-product-page">
      <div className="add-product-card">

        {/* Header */}
        <div className="add-product-header text-center">
          <FaBoxOpen className="add-product-header-icon" />
          <h2 className="add-product-title">Add Product</h2>
          <p className="add-product-subtitle">
            Enter the product details below
          </p>
        </div>

        {/* Form */}
        <form className="add-product-body" onSubmit={handleSubmit}>

          {/* Product Name */}
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Product Name
            </label>

            <div className="input-group">
              <span className="input-group-text">
                <FaTag />
              </span>

              <input
                id="name"
                type="text"
                name="name"
                className="form-control"
                placeholder="e.g. Galaxy S24"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Price + Stock */}
          <div className="row g-3 mb-3">

            <div className="col-6">
              <label htmlFor="price" className="form-label">
                Price
              </label>

              <div className="input-group">
                <span className="input-group-text">
                  <FaRupeeSign />
                </span>

                <input
                  id="price"
                  type="number"
                  name="price"
                  className="form-control"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="col-6">
              <label htmlFor="stock" className="form-label">
                Stock
              </label>

              <div className="input-group">
                <span className="input-group-text">
                  <FaWarehouse />
                </span>

                <input
                  id="stock"
                  type="number"
                  name="stock"
                  className="form-control"
                  placeholder="0"
                  min="0"
                  value={form.stock}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Image URL */}
          <div className="mb-3">
            <label htmlFor="image" className="form-label">
              Image URL
            </label>

            <div className="input-group">
              <span className="input-group-text">
                <FaImage />
              </span>

              <input
                id="image"
                type="url"
                name="image"
                className="form-control"
                placeholder="https://example.com/image.jpg"
                value={form.image}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Category */}
          <div className="mb-4">
            <label htmlFor="category" className="form-label">
              Category
            </label>

            <div className="input-group">
              <span className="input-group-text">
                <FaListUl />
              </span>

              <select
                id="category"
                name="category"
                className="form-select"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select category
                </option>

                {categories.map((category, index) => (
                  <option
                    value={category._id}
                    key={index}
                  >
                    {category.categoryname}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit */}
          <button type="submit" className="btn add-product-btn w-100">
            <FaPlus className="me-2" />
            Add Product
          </button>

        </form>
      </div>
    </div>
  );
}
