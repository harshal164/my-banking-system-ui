import React, { useState } from 'react';
import ServiceBase from './ServiceBase';
import api from '../services/api';
import './ServiceComponent.css';

const KeyCloak = () => {
  const [formData, setFormData] = useState({
    clientId: 'eazybank-callcenter-cc',
    clientSecret: 'qM8R47968MVVCWVgRiNyYlfvWDYCeyFQ',
    scope: 'openid email profile',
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
    <ServiceBase title="KeyCloak Authentication">
      <div className="service-actions">
        <div className="action-section">
          <h3>Get Client Credentials Token</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Client ID"
              value={formData.clientId}
              onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
            />
            <input
              type="password"
              placeholder="Client Secret"
              value={formData.clientSecret}
              onChange={(e) => setFormData({ ...formData, clientSecret: e.target.value })}
            />
            <input
              type="text"
              placeholder="Scope"
              value={formData.scope}
              onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
            />
            <button
              onClick={() => handleApiCall(() => api.keycloak.getClientCredentialsToken(
                formData.clientId,
                formData.clientSecret,
                formData.scope
              ))}
              disabled={loading}
            >
              Get Access Token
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
          {response.data && response.data.access_token && (
            <div style={{ marginTop: '1rem', padding: '1rem', background: '#e3f2fd', borderRadius: '4px' }}>
              <strong>Access Token:</strong>
              <div style={{ wordBreak: 'break-all', marginTop: '0.5rem', fontSize: '0.85rem' }}>
                {response.data.access_token}
              </div>
            </div>
          )}
        </div>
      )}
    </ServiceBase>
  );
};

export default KeyCloak;

