import React, { useState } from 'react';
import ServiceBase from './ServiceBase';
import api from '../services/api';
import './ServiceComponent.css';

const Messages = () => {
  const [formData, setFormData] = useState({
    accountNumber: '',
    name: '',
    email: '',
    mobileNumber: '',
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
    <ServiceBase title="Message Service">
      <div className="service-actions">
        <div className="action-section">
          <h3>Send Email</h3>
          <div className="form-group">
            <input
              type="number"
              placeholder="Account Number"
              value={formData.accountNumber}
              onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
            />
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
              onClick={() => handleApiCall(() => api.messages.sendEmail({
                accountNumber: parseInt(formData.accountNumber) || 0,
                name: formData.name,
                email: formData.email,
                mobileNumber: formData.mobileNumber,
              }))}
              disabled={loading}
            >
              Send Email
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Send SMS</h3>
          <div className="form-group">
            <input
              type="number"
              placeholder="Account Number"
              value={formData.accountNumber}
              onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
            />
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
              onClick={() => handleApiCall(() => api.messages.sendSms({
                accountNumber: parseInt(formData.accountNumber) || 0,
                name: formData.name,
                email: formData.email,
                mobileNumber: formData.mobileNumber,
              }))}
              disabled={loading}
            >
              Send SMS
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Send Email & SMS</h3>
          <div className="form-group">
            <input
              type="number"
              placeholder="Account Number"
              value={formData.accountNumber}
              onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
            />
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
              onClick={() => handleApiCall(() => api.messages.sendEmailSms({
                accountNumber: parseInt(formData.accountNumber) || 0,
                name: formData.name,
                email: formData.email,
                mobileNumber: formData.mobileNumber,
              }))}
              disabled={loading}
            >
              Send Email & SMS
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

export default Messages;

