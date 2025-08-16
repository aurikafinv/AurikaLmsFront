// import React, { useEffect, useState } from 'react';
// import axiosInstance from '../request';
// import { URL } from '../api';

// const ProductList = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const interestRateTypeMap = {
//     1: 'Flat',
//     2: 'Reducing'
//   };

//   const repaymentTypeMap = {
//     1: 'Daily',
//     2: 'Weekly',
//     3: 'Monthly',
//     4: 'Bullet',
//     5: 'Quarterly',
//     6: 'Half yearly',
//     7: 'Yearly'
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const fetchProducts = async () => {
//     try {
//       setLoading(true);
//       const response = await axiosInstance.get(URL.PRODUCT_LIST);

//       if (Array.isArray(response.data) && response.data.length > 0) {
//         setProducts(response.data);
//       } else {
//         setProducts([]);
//       }
//     } catch (error) {
//       console.error('Error fetching product list:', error);
//       setProducts([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container">
//       <h3 className="mb-4">Product List</h3>
//       <div className="table-responsive" style={{ maxHeight: '500px', overflowY: 'auto' }}>
//   <table className="table table-bordered table-hover align-middle" style={{ whiteSpace: 'nowrap' }}>
//     <thead className="table-dark">
//       <tr>
//         <th>S.No</th>
//         <th>Product Id</th>
//         <th>Product Name</th>
//         <th>Interest Rate</th>
//         <th>ROI</th>
//         <th>Processing Fee</th>
//         <th>Other Deduction</th>
//         <th>Loan Amount</th>
//         <th>Tenure(Days)</th>
//         <th>Repayment Type</th>
//         <th>No. of EMI</th>
//         <th>Product Type</th>
//         <th>Created Date</th>
//         <th>Updated Date</th>
//         <th>Actions</th>
//       </tr>
//     </thead>
//           <tbody>
//             {loading ? (
//               <tr>
//                 <td colSpan="14" className="text-center">
//                   Loading...
//                 </td>
//               </tr>
//             ) : products.length > 0 ? (
//               products.map((item, index) => (
//                 <tr key={item.id}>
//                   <td>{index + 1}</td>
//                   <td>{item.id}</td>
//                   <td>{item.productName}</td>
//                   <td>{item.interestRate}%</td>
//                   <td>{interestRateTypeMap[item.interestRateType] || item.interestRateType}</td>
//                   <td>₹{item.processFee?.toLocaleString()}</td>
//                   <td>₹{item.otherDeduction?.toLocaleString()}</td>
//                   <td>₹{item.loanAmount?.toLocaleString()}</td>
//                   <td>{item.tenureInDays}</td>
//                   <td>{repaymentTypeMap[item.repaymentType] || item.repaymentType}</td>
//                   <td>{item.numberOfEmi}</td>
//                   <td>{item.productType}</td>
//                   <td>{item.createdDate ? new Date(item.createdDate).toLocaleDateString() : ''}</td>
//                   <td>{item.updatedDate ? new Date(item.updatedDate).toLocaleDateString() : ''}</td>
//                   <td>
//                     <button className="btn btn-sm btn-warning me-2">Edit</button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="14" className="text-center text-muted">
//                   No products found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ProductList;


import React, { useEffect, useState } from 'react';
import axiosInstance from '../request';
import { URL } from '../api';
import { useNavigate } from 'react-router-dom';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editProduct, setEditProduct] = useState(null);
  const [formData, setFormData] = useState({
    interestRate: '',
    processFee: '',
    tenureInDays: '',
    numberOfEmi: ''
  });

  const navigate = useNavigate();

  const interestRateTypeMap = {
    1: 'Flat',
    2: 'Reducing'
  };

  const repaymentTypeMap = {
    1: 'Daily',
    2: 'Weekly',
    3: 'Monthly',
    4: 'Bullet',
    5: 'Quarterly',
    6: 'Half yearly',
    7: 'Yearly'
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(URL.PRODUCT_LIST);
      if (Array.isArray(response.data) && response.data.length > 0) {
        setProducts(response.data);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error('Error fetching product list:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (product) => {
    setEditProduct(product);
    setFormData({
      interestRate: product.interestRate || '',
      processFee: product.processFee || '',
      tenureInDays: product.tenureInDays || '',
      numberOfEmi: product.numberOfEmi || ''
    });
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdateProduct = async () => {
    try {
      await axiosInstance.post(URL.PRODUCT_CREATE, {
        id: editProduct.id,
        interestRate: formData.interestRate || null,
        processFee: formData.processFee || null,
        tenureInDays: formData.tenureInDays || null,
        numberOfEmi: formData.numberOfEmi || null
      });
      setEditProduct(null);
      fetchProducts();
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Product List</h3>
        <button className="btn btn-primary" onClick={() => navigate('/addProduct')}>
          Add Product
        </button>
      </div>

      <div className="table-responsive" style={{ maxHeight: '500px', overflowY: 'auto' }}>
        <table className="table table-bordered table-hover align-middle" style={{ whiteSpace: 'nowrap' }}>
          <thead className="table-dark">
            <tr>
              <th>S.No</th>
              <th>Product Id</th>
              <th>Product Name</th>
              <th>Interest Rate</th>
              <th>ROI</th>
              <th>Processing Fee</th>
              <th>Other Deduction</th>
              <th>Loan Amount</th>
              <th>Tenure(Days)</th>
              <th>Repayment Type</th>
              <th>No. of EMI</th>
              <th>Product Type</th>
              <th>Created Date</th>
              <th>Updated Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="15" className="text-center">
                  Loading...
                </td>
              </tr>
            ) : products.length > 0 ? (
              products.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.id}</td>
                  <td>{item.productName}</td>
                  <td>{item.interestRate}%</td>
                  <td>{interestRateTypeMap[item.interestRateType] || item.interestRateType}</td>
                  <td>₹{item.processFee?.toLocaleString()}</td>
                  <td>₹{item.otherDeduction?.toLocaleString()}</td>
                  <td>₹{item.loanAmount?.toLocaleString()}</td>
                  <td>{item.tenureInDays}</td>
                  <td>{repaymentTypeMap[item.repaymentType] || item.repaymentType}</td>
                  <td>{item.numberOfEmi}</td>
                  <td>{item.productType}</td>
                  <td>{item.createdDate ? new Date(item.createdDate).toLocaleDateString() : ''}</td>
                  <td>{item.updatedDate ? new Date(item.updatedDate).toLocaleDateString() : ''}</td>
                  <td>
                    <button className="btn btn-sm btn-warning me-2" onClick={() => handleEditClick(item)}>
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="15" className="text-center text-muted">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editProduct && (
        <div className="modal show fade" style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Product (ID: {editProduct.id})</h5>
                <button type="button" className="btn-close" onClick={() => setEditProduct(null)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label>Interest Rate</label>
                  <input
                    type="number"
                    className="form-control"
                    name="interestRate"
                    value={formData.interestRate}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="mb-3">
                  <label>Processing Fee</label>
                  <input
                    type="number"
                    className="form-control"
                    name="processFee"
                    value={formData.processFee}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="mb-3">
                  <label>Tenure (Days)</label>
                  <input
                    type="number"
                    className="form-control"
                    name="tenureInDays"
                    value={formData.tenureInDays}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="mb-3">
                  <label>No. of EMI</label>
                  <input
                    type="number"
                    className="form-control"
                    name="numberOfEmi"
                    value={formData.numberOfEmi}
                    onChange={handleFormChange}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setEditProduct(null)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleUpdateProduct}>Save Changes</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    
  );
};

export default ProductList;
