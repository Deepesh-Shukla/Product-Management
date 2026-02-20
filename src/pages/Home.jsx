import React from "react";
import { deleteProduct, getAllProduct } from "../service/ProductService";
import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const Home = () => {

  const [productList, setProductList] = useState([]);
  useEffect(() => {
    init();
  }, []);

  const init = () => {
    getAllProduct()
    .then((res) => {
      console.log(res.data);
      setProductList(res.data);
    })
    .catch((error) => {
      console.log(error);
    });
  }

   const [msg, setMSG] = useState();

  const deleteProd = (id)=>{
    deleteProduct(id)
    .then((res) => {
      setMSG("Product Deleted Successfully");
      init();
    })
    .catch((error) => {
      console.log(error);
    })
  };
  return (
    <div className="container mt-5">
      <div className="card shadow">
        {/* Header */}
        <div className="card-header text-center fw-bold fs-4">
          All Product List
          {msg && <p className="fs-4 text-center text-success">{msg}</p>}
        </div>

        {/* Table */}
        <div className="card-body p-0">
          <table className="table mb-0 text-center">
            <thead className="table-light">
              <tr>
                <th>Sl No</th>
                <th>Product Name</th>
                <th>Description</th>
                <th>Price</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {productList.map((product, num) => {
                return (
                  <tr>
                    <td>{num + 1}</td>
                    <td>{product.productName}</td>
                    <td>{product.description}</td>
                    <td>{product.price}</td>
                    <td>{product.status}</td>
                    <td>
                      <Link
                        to={"editProduct/" + product.productId}
                        className="btn btn-sm btn-primary"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => deleteProd(product.productId)}
                        className="btn btn-sm btn-danger ms-1"
                      >
                        Delete
                      </button>
                    </td>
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

export default Home;
