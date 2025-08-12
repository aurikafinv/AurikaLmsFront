import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axiosInstance from '../request';
import { URL } from '../api';
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';


const occupationLabels = {
  1: 'Salaried',
  2: 'Self Employed',
  3: 'Business Owner',
  4: 'Freelancer',
  5: 'Professional',
};

const genderOptions = {
  1: 'Male',
  2: 'Female',
  3: 'Other',
};

const maritalStatusOptions = {
  1: 'Married',
  2: 'Unmarried',
};

const useQuery = () => new URLSearchParams(useLocation().search);
const CustomerView = () => {
 const query = useQuery();
  const customer_id = query.get("customer_id");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editSection, setEditSection] = useState(null);
  const [editableData, setEditableData] = useState({});


   // Document states
  const [documents, setDocuments] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [selectedDocUrl, setSelectedDocUrl] = useState("");
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleZoomIn = () => setZoomLevel(prev => prev + 0.1);
  const handleZoomOut = () => setZoomLevel(prev => Math.max(0.5, prev - 0.1));
  const handleZoomReset = () => setZoomLevel(1);


    const fetchDocuments = async () => {
    try {
      const res = await axiosInstance.get(URL.DOCUMENT_GET_ALL, {
        params: { customer_id }
      });
      setDocuments(res.data);
    } catch (err) {
      console.error("Failed to fetch documents", err);
      toast.error("Failed to load documents");
    }
  };


   const handleViewDocument = (docUrl) => {
    setSelectedDocUrl(docUrl);
    setShowModal(true);
  };

   // Make sure toast library is installed and configured

const handleSave = async () => {
  try {
    let res;
    switch (editSection) {
      case 'personal':
        res = await axiosInstance.post(URL.UPDATE_CUSTOMER_DETAILS, {
          customer_id,
          ...editableData,
        });
        toast.success('Personal details updated');
        break;

      case 'employment':
        res = await axiosInstance.put(URL.UPDATE_EMPLOYMENT_DETAILS, {
          customer_id,
          ...editableData,
        });
        toast.success('Professional details updated');
        break;

      case 'reference':
        res = await axiosInstance.post(URL.UPDATE_REFERENCE_DETAILS, {
          customer_id,
          ...editableData,
        });
        toast.success('Reference details updated');
        break;

      case 'Current':
      case 'Permanent':
        res = await axiosInstance.post(URL.UPDATE_ADDRESS_DETAILS, {
          customer_id,
          address_type: editSection,
          ...editableData,
        });
        toast.success(`${editSection} address updated`);
        break;

      case 'bank':
        res = await axiosInstance.post(URL.UPDATE_BANK_DETAILS, {
          customer_id,
          ...editableData,
        });
        toast.success('Bank details updated');
        break;

      default:
        return;
    }

    // After successful update, reload latest data
    const fresh = await axiosInstance.get(URL.FULL_DETAILS, {
      params: { customer_id },
    });
    setData(fresh.data);
    setEditSection(null);
  } catch (err) {
    console.error(err);
    toast.error('Failed to update');
  }
};


  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await axiosInstance.get(URL.FULL_DETAILS, {
          params: { customer_id },
        });
        setData(res.data);
         setData(res.data);
        await fetchDocuments();
      } catch (err) {
        console.error('Failed to load details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [customer_id]);

  if (loading) return <div className="container mt-4">Loading...</div>;
  if (!data) return <div className="container mt-4 text-danger">No data found</div>;

  const { customerDetails, referenceList, employmentDetails, loanList, addressList, bankdetails } = data;

  const isEditing = (section) => editSection === section;

  const handleChange = (field, value) => {
    setEditableData({ ...editableData, [field]: value });
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <h3>Customer Profile</h3>
      </div>

      Personal Details
      <div className="card mt-3">
        <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
          <span>Personal Details</span>
          {!isEditing('personal') ? (
            <button className="btn btn-sm btn-warning" onClick={() => {
              setEditSection('personal');
              setEditableData({ ...customerDetails });
            }}>Edit</button>
          ) : (
            <div>
              <button className="btn btn-sm btn-success me-2" onClick={handleSave}>Save</button>

              <button className="btn btn-sm btn-secondary" onClick={() => setEditSection(null)}>Cancel</button>
            </div>
          )}
        </div>
        <div className="card-body row">
          {[
            ['full_name', 'Name'],
            ['father_name', "Father's Name"],
            ['phone_number', 'Mobile'],
            ['marital_status', 'Marital Status'],
            ['spouse_name', 'Spouse Name'],
            ['dob', 'DOB'],
            ['gender', 'Gender'],
          ].map(([key, label]) => (
            <div className="col-md-6 mb-2" key={key}>
              <label>{label}</label>
              <input
                className="form-control"
                value={isEditing('personal') ? editableData[key] : customerDetails[key]}
                disabled={!isEditing('personal')}
                onChange={(e) => handleChange(key, e.target.value)}
              />
            </div>
          ))}
          <div className="col-md-6 mb-2">
            <label>Occupation</label>
            <input
              className="form-control"
              value={occupationLabels[isEditing('personal') ? editableData.occupation : customerDetails.occupation]}
              disabled
            />
          </div>
        </div>
      </div>

      {/* Address Section */}
      {addressList && addressList.length > 0 && (
        <>
          {['Current', 'Permanent'].map((type) => {
            const address = addressList.find(a => a.address_type === type);
            return address ? (
              <div key={type} className="card mt-3">
                <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
                  <span>{type} Address</span>
                  {!isEditing(type) ? (
                    <button className="btn btn-sm btn-warning" onClick={() => {
                      setEditSection(type);
                      setEditableData({ ...address });
                    }}>Edit</button>
                  ) : (
                    <div>
                       <button className="btn btn-sm btn-success me-2" onClick={handleSave}>Save</button>
                      <button className="btn btn-sm btn-secondary" onClick={() => setEditSection(null)}>Cancel</button>
                    </div>
                  )}
                </div>
                <div className="card-body row">
                  {[
                    ['full_address', 'Address'],
                    ['land_mark', 'Landmark'],
                    ['city', 'City'],
                    ['state', 'State'],
                    ['pin_code', 'Pincode'],
                  ].map(([key, label]) => (
                    <div className="col-md-6 mb-2" key={key}>
                      <label>{label}</label>
                      <input
                        className="form-control"
                        value={isEditing(type) ? editableData[key] : address[key]}
                        disabled={!isEditing(type)}
                        onChange={(e) => handleChange(key, e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : null;
          })}
        </>
      )}

      {/* Professional Details */}
      {employmentDetails && (
        <div className="card mt-3">
          <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
            <span>Professional Details</span>
            {!isEditing('employment') ? (
              <button className="btn btn-sm btn-warning" onClick={() => {
                setEditSection('employment');
                setEditableData({ ...employmentDetails });
              }}>Edit</button>
            ) : (
              <div>
                 <button className="btn btn-sm btn-success me-2" onClick={handleSave}>Save</button>
                <button className="btn btn-sm btn-secondary" onClick={() => setEditSection(null)}>Cancel</button>
              </div>
            )}
          </div>
          <div className="card-body row">
            {[
              ['company_name', 'Company'],
              ['hr_contact_number', 'Company Phone'],
              ['monthly_income', 'Income'],
              ['company_address', 'Company Address'],
              ['office_landmark', 'Landmark'],
              ['office_city_name', 'City'],
              ['office_state_name', 'State'],
              ['office_pin_code', 'Pincode'],
            ].map(([key, label]) => (
              <div className="col-md-6 mb-2" key={key}>
                <label>{label}</label>
                <input
                  className="form-control"
                  value={
                    key === 'monthly_income'
                      ? `₹${(isEditing('employment') ? editableData[key] : employmentDetails[key]).toLocaleString()}`
                      : isEditing('employment')
                      ? editableData[key]
                      : employmentDetails[key]
                  }
                  disabled={!isEditing('employment')}
                  onChange={(e) => handleChange(key, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reference Details */}
      {referenceList?.length > 0 && (
        <div className="card mt-3">
          <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
            <span>Reference Details</span>
            {!isEditing('reference') ? (
              <button className="btn btn-sm btn-warning" onClick={() => {
                setEditSection('reference');
                setEditableData({ ...referenceList[0] }); // handle first for now
              }}>Edit</button>
            ) : (
              <div>
                 <button className="btn btn-sm btn-success me-2" onClick={handleSave}>Save</button>
                <button className="btn btn-sm btn-secondary" onClick={() => setEditSection(null)}>Cancel</button>
              </div>
            )}
          </div>
          <div className="card-body row">
            {referenceList.map((ref, idx) => (
              <React.Fragment key={idx}>
                {[
                  ['reference_type_name', 'Reference Type'],
                  ['full_name', 'Name'],
                  ['phone_number', 'Phone Number'],
                ].map(([key, label]) => (
                  <div className="col-md-4 mb-2" key={key + idx}>
                    <label>{label}</label>
                    <input
                      className="form-control"
                      value={isEditing('reference') ? editableData[key] : ref[key]}
                      disabled={!isEditing('reference')}
                      onChange={(e) => handleChange(key, e.target.value)}
                    />
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Loan History (Static) */}
      {loanList && (
        <div className="card mt-3">
          <div className="card-header bg-dark text-white">Loan History</div>
          <div className="card-body table-responsive">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Loan ID</th>
                  <th>Amount</th>
                  <th>Disbursed Date</th>
                  <th>ROI</th>
                  <th>Tenure</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{loanList.loan_id}</td>
                  <td>₹{loanList.loan_amount.toLocaleString()}</td>
                  <td>{loanList.disbursed_date}</td>
                  <td>{loanList.roi}%</td>
                  <td>{loanList.tenure} months</td>
                  <td>
                    <span className={`badge ${loanList.status_name === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                      {loanList.status_name}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Bank Details (Static for now) */}
      <div className="card mt-3">
        <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
            <span>Bank Details</span>
            {!isEditing('Bank') ? (
              <button className="btn btn-sm btn-warning" onClick={() => {
                setEditSection('Bank');
                setEditableData({ ...bankdetails });
              }}>Edit</button>
            ) : (
              <div>
                 <button className="btn btn-sm btn-success me-2" onClick={handleSave}>Save</button>
                <button className="btn btn-sm btn-secondary" onClick={() => setEditSection(null)}>Cancel</button>
              </div>
            )}
          </div>
        <div className="card-body row">
          <div className="col-md-6 mb-2">
            <label>Account No.</label>
            <input className="form-control" value={"123456789"} disabled />
          </div>
          <div className="col-md-6 mb-2">
            <label>IFSC Code</label>
            <input className="form-control" value={"BARBOJASPUR"} disabled />
          </div>
          <div className="col-md-6 mb-2">
            <label>Bank Name</label>
            <input className="form-control" value={"Bank of baroda"} disabled />
          </div>
        </div>
      </div>

      {/* Uploaded Documents */}
      {/* Uploaded Documents */}
      <div className="card mt-3 mb-5">
        <div className="card-header bg-dark text-white">Uploaded Documents</div>
        <div className="card-body">
          {Object.keys(documents).length > 0 ? (
            <ul className="list-group">
              {Object.entries(documents).flatMap(([category, docs]) =>
                docs.map((doc, index) => (
                  <li key={`${category}-${index}`} className="list-group-item">
                    {doc.document_name || category}
                    <button
                      className="btn btn-sm btn-outline-primary float-end"
                      onClick={() => handleViewDocument(doc.document_url)}
                    >
                      View
                    </button>
                  </li>
                ))
              )}
            </ul>
          ) : (
            <p className="text-muted">No documents uploaded</p>
          )}
        </div>
      </div>

      {/* Modal to view document */}
     {showModal && (
  <div
    className="modal fade show"
    style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}
    onClick={() => setShowModal(false)}
  >
    <div className="modal-dialog modal-lg" onClick={(e) => e.stopPropagation()}>
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">View Document</h5>
          <div>
            <button className="btn btn-sm btn-outline-secondary me-1" onClick={handleZoomOut}>-</button>
            <button className="btn btn-sm btn-outline-secondary me-1" onClick={handleZoomIn}>+</button>
            <button className="btn btn-sm btn-outline-secondary me-3" onClick={handleZoomReset}>Reset</button>
            <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
          </div>
        </div>
        <div className="modal-body" style={{ overflow: "auto" }}>
          {selectedDocUrl ? (
            <div style={{ transform: `scale(${zoomLevel})`, transformOrigin: "top left" }}>
              <iframe
                src={selectedDocUrl}
                title="Document"
                width="100%"
                height="500px"
                style={{ border: "none" }}
              ></iframe>
            </div>
          ) : (
            <p>No document selected</p>
          )}
        </div>
      </div>
    </div>
  </div>
)}
    </div>
  );
};


export default CustomerView;
