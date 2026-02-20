import React from "react";
import { useState } from "react";
import { saveProduct } from "../service/ProductService";

const AddProduct = () => {

  const [product, setProduct] = useState({
    productName : "",
    description : "",
    price : "",
    status : ""
  });

  const [msg, setMSG] = useState();

  const handleChange = (e) => {
    const value = e.target.value;
    setProduct({...product, [e.target.name] : value })
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    saveProduct(product)
      .then(() => {
        console.log("Product Added Successfully");
        setMSG("Product Added Successfully");
        setProduct({
          productName: "",
          description: "",
          price: "",
          status: "",
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">Add Product</h3>

        {msg && <p className="fs-4 text-center text-success">{msg}</p>}
        <form onSubmit={(e) => handleSubmit(e)}>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter Product Name"
              name="productName"
              value={product.productName}
              onChange={(e) => handleChange(e)}
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter Description"
              name="description"
              value={product.description}
              onChange={(e) => handleChange(e)}
            />
          </div>

          <div className="mb-3">
            <input
              type="number"
              className="form-control"
              placeholder="Enter Price"
              name="price"
              value={product.price}
              onChange={(e) => handleChange(e)}
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter Status"
              name="status"
              value={product.status}
              onChange={(e) => handleChange(e)}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
