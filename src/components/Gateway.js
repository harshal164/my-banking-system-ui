import React, { useState } from 'react';
import ServiceBase from './ServiceBase';
import api from '../services/api';
import './ServiceComponent.css';

const Gateway = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobileNumber: '',
  });
  const [mobileNumber, setMobileNumber] = useState('');
  const [useEazybank, setUseEazybank] = useState(true);
  const [token, setToken] = useState('');
  const [service, setService] = useState('accounts');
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
    <ServiceBase title="Gateway Server">
      <div className="service-actions">
        <div className="action-section">
          <h3>Create Account via Gateway</h3>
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
            <label>
              <input
                type="checkbox"
                checked={useEazybank}
                onChange={(e) => setUseEazybank(e.target.checked)}
              />
              Use /eazybank prefix
            </label>
            <input
              type="text"
              placeholder="Bearer Token (optional)"
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />
            <button
              onClick={() => handleApiCall(() => api.gateway.createAccount({
                name: formData.name,
                email: formData.email,
                mobileNumber: formData.mobileNumber,
              }, useEazybank, token || null))}
              disabled={loading}
            >
              Create Account
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Fetch Account via Gateway</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
            <label>
              <input
                type="checkbox"
                checked={useEazybank}
                onChange={(e) => setUseEazybank(e.target.checked)}
              />
              Use /eazybank prefix
            </label>
            <button
              onClick={() => handleApiCall(() => api.gateway.fetchAccount(mobileNumber, useEazybank))}
              disabled={loading || !mobileNumber}
            >
              Fetch Account
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Create Card via Gateway</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
            <input
              type="text"
              placeholder="Bearer Token (optional)"
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />
            <button
              onClick={() => handleApiCall(() => api.gateway.createCard(mobileNumber, token || null))}
              disabled={loading || !mobileNumber}
            >
              Create Card
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Create Loan via Gateway</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
            <input
              type="text"
              placeholder="Bearer Token (optional)"
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />
            <button
              onClick={() => handleApiCall(() => api.gateway.createLoan(mobileNumber, token || null))}
              disabled={loading || !mobileNumber}
            >
              Create Loan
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
            <button
              onClick={() => handleApiCall(() => api.gateway.fetchCustomerDetails(mobileNumber))}
              disabled={loading || !mobileNumber}
            >
              Fetch Customer Details
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Service Info</h3>
          <div className="form-group">
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="accounts">Accounts</option>
              <option value="cards">Cards</option>
              <option value="loans">Loans</option>
            </select>
            <div className="button-group">
              <button onClick={() => handleApiCall(() => api.gateway.contactInfo(service))} disabled={loading}>
                Contact Info
              </button>
              <button onClick={() => handleApiCall(() => api.gateway.buildInfo(service))} disabled={loading}>
                Build Info
              </button>
              <button onClick={() => handleApiCall(() => api.gateway.javaVersion(service))} disabled={loading}>
                Java Version
              </button>
            </div>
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

export default Gateway;

