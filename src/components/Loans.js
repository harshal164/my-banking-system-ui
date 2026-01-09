import React, { useState } from 'react';
import ServiceBase from './ServiceBase';
import api from '../services/api';
import './ServiceComponent.css';

const Loans = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [formData, setFormData] = useState({
    mobileNumber: '',
    loanNumber: '',
    loanType: '',
    totalLoan: '',
    amountPaid: '',
    outstandingAmount: '',
  });
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleApiCall = async (apiCall) => {
    setLoading(true);
    setError(null);
    setResponse(null);
    try {
      const result = await apiCall();
      setResponse({ status: result.status, data: result.data });
    } catch (err) {
      setError({
        message: err.message,
        response: err.response ? { status: err.response.status, data: err.response.data } : null,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ServiceBase title="Loans Service">
      <div className="service-actions">
        <div className="action-section">
          <h3>Create Loan</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
            <button
              onClick={() => handleApiCall(() => api.loans.create(mobileNumber))}
              disabled={loading || !mobileNumber}
            >
              Create Loan
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Fetch Loan</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
            <button
              onClick={() => handleApiCall(() => api.loans.fetch(mobileNumber))}
              disabled={loading || !mobileNumber}
            >
              Fetch Loan
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Update Loan</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={formData.mobileNumber}
              onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
            />
            <input
              type="text"
              placeholder="Loan Number"
              value={formData.loanNumber}
              onChange={(e) => setFormData({ ...formData, loanNumber: e.target.value })}
            />
            <input
              type="text"
              placeholder="Loan Type"
              value={formData.loanType}
              onChange={(e) => setFormData({ ...formData, loanType: e.target.value })}
            />
            <input
              type="number"
              placeholder="Total Loan"
              value={formData.totalLoan}
              onChange={(e) => setFormData({ ...formData, totalLoan: e.target.value })}
            />
            <input
              type="number"
              placeholder="Amount Paid"
              value={formData.amountPaid}
              onChange={(e) => setFormData({ ...formData, amountPaid: e.target.value })}
            />
            <input
              type="number"
              placeholder="Outstanding Amount"
              value={formData.outstandingAmount}
              onChange={(e) => setFormData({ ...formData, outstandingAmount: e.target.value })}
            />
            <button
              onClick={() => handleApiCall(() => api.loans.update({
                mobileNumber: formData.mobileNumber,
                loanNumber: formData.loanNumber,
                loanType: formData.loanType,
                totalLoan: parseInt(formData.totalLoan) || 0,
                amountPaid: parseInt(formData.amountPaid) || 0,
                outstandingAmount: parseInt(formData.outstandingAmount) || 0,
              }))}
              disabled={loading}
            >
              Update Loan
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Delete Loan</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
            <button
              onClick={() => handleApiCall(() => api.loans.delete(mobileNumber))}
              disabled={loading || !mobileNumber}
            >
              Delete Loan
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>System Info</h3>
          <div className="button-group">
            <button onClick={() => handleApiCall(() => api.loans.buildInfo())} disabled={loading}>
              Build Info
            </button>
            <button onClick={() => handleApiCall(() => api.loans.javaVersion())} disabled={loading}>
              Java Version
            </button>
            <button onClick={() => handleApiCall(() => api.loans.contactInfo())} disabled={loading}>
              Contact Info
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Actuator</h3>
          <div className="button-group">
            <button onClick={() => handleApiCall(() => api.loans.refreshConfig())} disabled={loading}>
              Refresh Config
            </button>
            <button 
              onClick={() => handleApiCall(() => api.loans.shutdown())} 
              disabled={loading}
              className="danger-button"
            >
              Shutdown
            </button>
          </div>
        </div>
      </div>

      {loading && <div className="loading">Loading...</div>}
      {error && (
        <div className="error-response">
          <h4>Error</h4>
          <pre>{JSON.stringify(error, null, 2)}</pre>
        </div>
      )}
      {response && (
        <div className="success-response">
          <div className="status-badge">Status: {response.status}</div>
          <pre>{JSON.stringify(response.data, null, 2)}</pre>
        </div>
      )}
    </ServiceBase>
  );
};

export default Loans;

