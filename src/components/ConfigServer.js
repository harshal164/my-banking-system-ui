import React, { useState } from 'react';
import ServiceBase from './ServiceBase';
import api from '../services/api';
import './ServiceComponent.css';

const ConfigServer = () => {
  const [text, setText] = useState('');
  const [encrypted, setEncrypted] = useState('');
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
    <ServiceBase title="Config Server">
      <div className="service-actions">
        <div className="action-section">
          <h3>Encrypt</h3>
          <div className="form-group">
            <textarea
              placeholder="Text to encrypt"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows="4"
            />
            <button
              onClick={() => handleApiCall(() => api.config.encrypt(text))}
              disabled={loading || !text}
            >
              Encrypt
            </button>
          </div>
        </div>

        <div className="action-section">
          <h3>Decrypt</h3>
          <div className="form-group">
            <textarea
              placeholder="Encrypted text to decrypt"
              value={encrypted}
              onChange={(e) => setEncrypted(e.target.value)}
              rows="4"
            />
            <button
              onClick={() => handleApiCall(() => api.config.decrypt(encrypted))}
              disabled={loading || !encrypted}
            >
              Decrypt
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

export default ConfigServer;

