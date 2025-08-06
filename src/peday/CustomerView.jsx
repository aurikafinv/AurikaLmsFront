import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const CustomerView = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const customerId = queryParams.get("CustomerId");

    const [customer, setCustomer] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [selectedDoc, setSelectedDoc] = useState(null);

    useEffect(() => {
        const dummy = {
            id: customerId,
            name: 'Rahul Verma',
            fatherName: 'Suresh Verma',
            email: 'rahul.verma@gmail.com',
            mobile: '9876543210',
            dob: '1990-01-15',
            gender: 'Male',
            address: '123 MG Road, Delhi',
            kycStatus: 'Verified',
            profession: 'Software Engineer',
            company: 'TCS',
            companyPhone: '011-12345678',
            companyAddress: 'Plot 45, Sector 18, Gurgaon',
            income: 85000,
            accountNo: 'XXXXXX8901',
            ifsc: 'SBIN0001234',
            bankName: 'State Bank of India',
            referenceName: 'Amit Singh',
            referenceContact: '9998887770',
            documents: [
                { name: 'Aadhar Card', link: '/docs/aadhar.pdf' },
                { name: 'PAN Card', link: '/docs/pan.pdf' },
                { name: 'Selfie', link: '/docs/selfie.jpg' },
                { name: 'Loan Agreement', link: '/docs/agreement.pdf' }
            ],
            loans: [
                { loanId: 101, type: 'Personal', amount: 200000, date: '2023-06-10', status: 'Closed' },
                { loanId: 202, type: 'Business', amount: 500000, date: '2024-02-05', status: 'Active' }
            ],
        };
        setCustomer(dummy);
    }, [customerId]);

    const handleChange = (e) => {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value,
        });
    };

    const handleSave = () => {
        alert('Customer details saved successfully!');
        setIsEditing(false);
    };

    const openDocModal = (doc) => {
        setSelectedDoc(doc);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedDoc(null);
    };

    if (!customer) return <div className="text-center mt-5">Loading...</div>;

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between mb-3">
                <h3>Customer Profile</h3>
                <button className={`btn ${isEditing ? 'btn-success' : 'btn-warning'}`} onClick={() => isEditing ? handleSave() : setIsEditing(true)}>
                    {isEditing ? 'Save' : 'Edit'}
                </button>
            </div>

            {/* Personal Details */}
            <div className="card mb-4">
                <div className="card-header bg-dark text-white">Personal Details</div>
                <div className="card-body row g-3">
                    <div className="col-md-6">
                        <label>Name</label>
                        <input name="name" className="form-control" disabled={!isEditing} value={customer.name} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label>Father's Name</label>
                        <input name="fatherName" className="form-control" disabled={!isEditing} value={customer.fatherName} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label>Email</label>
                        <input name="email" className="form-control" disabled={!isEditing} value={customer.email} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label>Mobile</label>
                        <input name="mobile" className="form-control" disabled={!isEditing} value={customer.mobile} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label>DOB</label>
                        <input name="dob" className="form-control" disabled={!isEditing} value={customer.dob} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label>Gender</label>
                        <select name="gender" className="form-select" disabled={!isEditing} value={customer.gender} onChange={handleChange}>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div className="col-md-6">
                        <label>KYC Status</label>
                        <select name="kycStatus" className="form-select" disabled={!isEditing} value={customer.kycStatus} onChange={handleChange}>
                            <option>Verified</option>
                            <option>Pending</option>
                        </select>
                    </div>
                    <div className="col-md-12">
                        <label>Address</label>
                        <input name="address" className="form-control" disabled={!isEditing} value={customer.address} onChange={handleChange} />
                    </div>
                </div>
            </div>

            {/* Professional Details */}
            <div className="card mb-4">
                <div className="card-header bg-primary text-white">Professional Details</div>
                <div className="card-body row g-3">
                    <div className="col-md-6">
                        <label>Profession</label>
                        <input name="profession" className="form-control" disabled={!isEditing} value={customer.profession} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label>Company</label>
                        <input name="company" className="form-control" disabled={!isEditing} value={customer.company} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label>Company Phone</label>
                        <input name="companyPhone" className="form-control" disabled={!isEditing} value={customer.companyPhone} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label>Company Address</label>
                        <input name="companyAddress" className="form-control" disabled={!isEditing} value={customer.companyAddress} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label>Income</label>
                        <input name="income" className="form-control" disabled={!isEditing} value={customer.income} onChange={handleChange} />
                    </div>
                </div>
            </div>

            {/* Banking Details */}
            <div className="card mb-4">
                <div className="card-header bg-success text-white">Banking Details</div>
                <div className="card-body row g-3">
                    <div className="col-md-6">
                        <label>Bank Name</label>
                        <input name="bankName" className="form-control" disabled={!isEditing} value={customer.bankName} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label>Account No</label>
                        <input name="accountNo" className="form-control" disabled={!isEditing} value={customer.accountNo} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label>IFSC Code</label>
                        <input name="ifsc" className="form-control" disabled={!isEditing} value={customer.ifsc} onChange={handleChange} />
                    </div>
                </div>
            </div>

            {/* Reference Details */}
            <div className="card mb-4">
                <div className="card-header bg-warning">Reference Details</div>
                <div className="card-body row g-3">
                    <div className="col-md-6">
                        <label>Reference Name</label>
                        <input name="referenceName" className="form-control" disabled={!isEditing} value={customer.referenceName} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                        <label>Reference Contact</label>
                        <input name="referenceContact" className="form-control" disabled={!isEditing} value={customer.referenceContact} onChange={handleChange} />
                    </div>
                </div>
            </div>

            {/* Loan History */}
            <div className="card mb-4">
                <div className="card-header bg-info text-white">Loan History</div>
                <div className="card-body table-responsive">
                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th>Loan ID</th>
                                <th>Type</th>
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>View</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customer.loans.map((loan) => (
                                <tr key={loan.loanId}>
                                    <td>{loan.loanId}</td>
                                    <td>{loan.type}</td>
                                    <td>₹{loan.amount.toLocaleString()}</td>
                                    <td>{loan.date}</td>
                                    <td>
                                        <span className={`badge ${loan.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>{loan.status}</span>
                                    </td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-primary"
                                            onClick={() => window.location.href = `#/LoanView?loanId=${loan.loanId}`}>
                                            View Loan
                                        </button>

                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Uploaded Documents */}
            <div className="card mb-5">
                <div className="card-header bg-secondary text-white">Uploaded Documents</div>
                <div className="card-body">
                    <ul className="list-group">
                        {customer.documents.map((doc, index) => (
                            <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                                {doc.name}
                                <button className="btn btn-sm btn-outline-primary" onClick={() => openDocModal(doc)}>
                                    View
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Modal for Document View */}
            {showModal && selectedDoc && (
                <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">{selectedDoc.name}</h5>
                                <button type="button" className="btn-close" onClick={closeModal}></button>
                            </div>
                            <div className="modal-body" style={{ height: '500px' }}>
                                <iframe
                                    src={selectedDoc.link}
                                    title={selectedDoc.name}
                                    width="100%"
                                    height="100%"
                                    frameBorder="0"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CustomerView;