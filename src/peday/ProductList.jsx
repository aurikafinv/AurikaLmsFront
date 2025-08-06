import React, { useEffect, useState } from 'react';

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Dummy product data; replace with your API call
    const dummyProducts = [
      {
        id: 1,
        productName: 'Personal Loan',
        interestRate: '13%',
        tenure: '36 Months',
        maxAmount: 500000,
        status: 'Active',
        remarks: 'Most popular product',
      },
      {
        id: 2,
        productName: 'Business Loan',
        interestRate: '15%',
        tenure: '48 Months',
        maxAmount: 1000000,
        status: 'Inactive',
        remarks: 'Paused temporarily',
      },
    ];
    setProducts(dummyProducts);
  }, []);

  return (
    <div className="container">
      <h3 className="mb-4">Product List</h3>
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Product Name</th>
              <th>Interest Rate</th>
              <th>Tenure</th>
              <th>Max Amount</th>
              <th>Status</th>
              <th>Remarks</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.productName}</td>
                <td>{item.interestRate}</td>
                <td>{item.tenure}</td>
                <td>₹{item.maxAmount.toLocaleString()}</td>
                <td>
                  <span className={`badge ${item.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                    {item.status}
                  </span>
                </td>
                <td>{item.remarks}</td>
                <td>
                  <button className="btn btn-sm btn-warning me-2">Edit</button>
                  <button className="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center text-muted">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;
