import React from 'react'
import { useState } from "react";
import { getProductById, saveProduct, updateProduct } from "../service/ProductService";
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect } from 'react';

const EditProduct = () => {
  const [product, setProduct] = useState({
      productId : "",
      productName : "",
      description : "",
      price : "",
      status : ""
    });
  
    const {id} = useParams();
    console.log(id);

    const [msg, setMSG] = useState();

    useEffect(() => {
      getProductById(id)
        .then((res) => {
          setProduct(res.data);
        })
        .catch((error) => {
          console.log(error);
        });
    }, []);
  
    const handleChange = (e) => {
      const value = e.target.value;
      setProduct({...product, [e.target.name] : value })
    }

    const navigate = useNavigate();
  
    const handleUpdate = (e) => {
      e.preventDefault();
      updateProduct(product)
        .then(() => {
            navigate("/");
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
          <form onSubmit={(e) => handleUpdate(e)}>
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
              Update
            </button>
          </form>
        </div>
      </div>
    );

  }
export default EditProduct
