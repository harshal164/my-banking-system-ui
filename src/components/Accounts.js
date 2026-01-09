import React, { useState } from 'react';
import ServiceBase from './ServiceBase';
import api from '../services/api';
import './ServiceComponent.css';

const Accounts = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobileNumber: '',
    accountNumber: '',
    accountType: '',
    branchAddress: '',
  });
  const [mobileNumber, setMobileNumber] = useState('');
  const [correlationId, setCorrelationId] = useState('43gtrt-trtrrtgf');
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
    <ServiceBase title="Accounts Service">
      <div className="service-actions">
        <div className="action-section">
          <h3>Create Account</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <input
              type="text"
              placeholder="Mobile Number"
              value={formData.mobileNumber}
              onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
            />
            <button
              onClick={() => handleApiCall(() => api.accounts.create({
                name: formData.name,
                email: formData.email,
                mobileNumber: formData.mobileNumber,
              }))}
              disabled={loading}
            >
              Create Account
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Fetch Account</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
            <button
              onClick={() => handleApiCall(() => api.accounts.fetch(mobileNumber))}
              disabled={loading || !mobileNumber}
            >
              Fetch Account
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Update Account</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <input
              type="text"
              placeholder="Mobile Number"
              value={formData.mobileNumber}
              onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
            />
            <input
              type="text"
              placeholder="Account Number"
              value={formData.accountNumber}
              onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
            />
            <input
              type="text"
              placeholder="Account Type"
              value={formData.accountType}
              onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
            />
            <input
              type="text"
              placeholder="Branch Address"
              value={formData.branchAddress}
              onChange={(e) => setFormData({ ...formData, branchAddress: e.target.value })}
            />
            <button
              onClick={() => handleApiCall(() => api.accounts.update({
                name: formData.name,
                email: formData.email,
                mobileNumber: formData.mobileNumber,
                accountsDto: {
                  accountNumber: parseInt(formData.accountNumber) || 0,
                  accountType: formData.accountType,
                  branchAddress: formData.branchAddress,
                },
              }))}
              disabled={loading}
            >
              Update Account
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Delete Account</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
            <button
              onClick={() => handleApiCall(() => api.accounts.delete(mobileNumber))}
              disabled={loading || !mobileNumber}
            >
              Delete Account
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Fetch Customer Details</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
            <input
              type="text"
              placeholder="Correlation ID"
              value={correlationId}
              onChange={(e) => setCorrelationId(e.target.value)}
            />
            <button
              onClick={() => handleApiCall(() => api.accounts.fetchCustomerDetails(mobileNumber, correlationId))}
              disabled={loading || !mobileNumber}
            >
              Fetch Customer Details
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>System Info</h3>
          <div className="button-group">
            <button onClick={() => handleApiCall(() => api.accounts.buildInfo())} disabled={loading}>
              Build Info
            </button>
            <button onClick={() => handleApiCall(() => api.accounts.javaVersion())} disabled={loading}>
              Java Version
            </button>
            <button onClick={() => handleApiCall(() => api.accounts.contactInfo())} disabled={loading}>
              Contact Info
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Actuator</h3>
          <div className="button-group">
            <button onClick={() => handleApiCall(() => api.accounts.refreshConfig())} disabled={loading}>
              Refresh Config
            </button>
            <button onClick={() => handleApiCall(() => api.accounts.busRefresh())} disabled={loading}>
              Bus Refresh
            </button>
            <button 
              onClick={() => handleApiCall(() => api.accounts.shutdown())} 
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

export default Accounts;

