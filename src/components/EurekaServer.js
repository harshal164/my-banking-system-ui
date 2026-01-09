import React, { useState } from 'react';
import ServiceBase from './ServiceBase';
import api from '../services/api';
import './ServiceComponent.css';

const EurekaServer = () => {
  const [appName, setAppName] = useState('cards');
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
    <ServiceBase title="Eureka Server">
      <div className="service-actions">
        <div className="action-section">
          <h3>Get Registered Apps</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="App Name (e.g., cards, accounts, loans)"
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
            />
            <button
              onClick={() => handleApiCall(() => api.eureka.getApps(appName))}
              disabled={loading || !appName}
            >
              Get Apps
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

export default EurekaServer;

