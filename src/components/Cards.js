import React, { useState } from 'react';
import ServiceBase from './ServiceBase';
import api from '../services/api';
import './ServiceComponent.css';

const Cards = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [formData, setFormData] = useState({
    mobileNumber: '',
    cardNumber: '',
    cardType: '',
    totalLimit: '',
    amountUsed: '',
    availableAmount: '',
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
    <ServiceBase title="Cards Service">
      <div className="service-actions">
        <div className="action-section">
          <h3>Create Card</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
            <button
              onClick={() => handleApiCall(() => api.cards.create(mobileNumber))}
              disabled={loading || !mobileNumber}
            >
              Create Card
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Fetch Card</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
            <button
              onClick={() => handleApiCall(() => api.cards.fetch(mobileNumber))}
              disabled={loading || !mobileNumber}
            >
              Fetch Card
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Update Card</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={formData.mobileNumber}
              onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
            />
            <input
              type="text"
              placeholder="Card Number"
              value={formData.cardNumber}
              onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
            />
            <input
              type="text"
              placeholder="Card Type"
              value={formData.cardType}
              onChange={(e) => setFormData({ ...formData, cardType: e.target.value })}
            />
            <input
              type="number"
              placeholder="Total Limit"
              value={formData.totalLimit}
              onChange={(e) => setFormData({ ...formData, totalLimit: e.target.value })}
            />
            <input
              type="number"
              placeholder="Amount Used"
              value={formData.amountUsed}
              onChange={(e) => setFormData({ ...formData, amountUsed: e.target.value })}
            />
            <input
              type="number"
              placeholder="Available Amount"
              value={formData.availableAmount}
              onChange={(e) => setFormData({ ...formData, availableAmount: e.target.value })}
            />
            <button
              onClick={() => handleApiCall(() => api.cards.update({
                mobileNumber: formData.mobileNumber,
                cardNumber: formData.cardNumber,
                cardType: formData.cardType,
                totalLimit: parseInt(formData.totalLimit) || 0,
                amountUsed: parseInt(formData.amountUsed) || 0,
                availableAmount: parseInt(formData.availableAmount) || 0,
              }))}
              disabled={loading}
            >
              Update Card
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Delete Card</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
            />
            <button
              onClick={() => handleApiCall(() => api.cards.delete(mobileNumber))}
              disabled={loading || !mobileNumber}
            >
              Delete Card
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>System Info</h3>
          <div className="button-group">
            <button onClick={() => handleApiCall(() => api.cards.buildInfo())} disabled={loading}>
              Build Info
            </button>
            <button onClick={() => handleApiCall(() => api.cards.javaVersion())} disabled={loading}>
              Java Version
            </button>
            <button onClick={() => handleApiCall(() => api.cards.contactInfo())} disabled={loading}>
              Contact Info
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Actuator</h3>
          <div className="button-group">
            <button onClick={() => handleApiCall(() => api.cards.refreshConfig())} disabled={loading}>
              Refresh Config
            </button>
            <button 
              onClick={() => handleApiCall(() => api.cards.shutdown())} 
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

export default Cards;

