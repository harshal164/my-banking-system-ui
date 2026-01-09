import axios from 'axios';

// Use proxy paths in development to avoid CORS issues
// In production, these would be full URLs
const isDevelopment = process.env.NODE_ENV === 'development';

const ACCOUNTS_BASE = isDevelopment ? '/accounts-api' : 'http://localhost:8080';
const ACCOUNTS_ACTUATOR = isDevelopment ? '/accounts-actuator' : 'http://localhost:8080';
const CARDS_BASE = isDevelopment ? '/cards-api' : 'http://localhost:9000';
const CARDS_ACTUATOR = isDevelopment ? '/cards-actuator' : 'http://localhost:9000';
const LOANS_BASE = isDevelopment ? '/loans-api' : 'http://localhost:8090';
const LOANS_ACTUATOR = isDevelopment ? '/loans-actuator' : 'http://localhost:8090';
const CONFIG_BASE = isDevelopment ? '/config' : 'http://localhost:8071';
const EUREKA_BASE = isDevelopment ? '/eureka' : 'http://localhost:8070';
const GATEWAY_BASE = isDevelopment ? '/gateway' : 'http://localhost:8072';
const KEYCLOAK_BASE = isDevelopment ? '/keycloak' : 'http://localhost:7080';
const MESSAGES_BASE = isDevelopment ? '/messages' : 'http://localhost:9010';

const api = {
  // Accounts Service (port 8080)
  accounts: {
    create: (data) => axios.post(`${ACCOUNTS_BASE}/api/create`, data),
    fetch: (mobileNumber) => axios.get(`${ACCOUNTS_BASE}/api/fetch`, { params: { mobileNumber } }),
    update: (data) => axios.put(`${ACCOUNTS_BASE}/api/update`, data),
    delete: (mobileNumber) => axios.delete(`${ACCOUNTS_BASE}/api/delete`, { params: { mobileNumber } }),
    fetchCustomerDetails: (mobileNumber, correlationId) => 
      axios.get(`${ACCOUNTS_BASE}/api/fetchCustomerDetails`, { 
        params: { mobileNumber },
        headers: { 'eazybank-correlation-id': correlationId || '43gtrt-trtrrtgf' }
      }),
    buildInfo: () => axios.get(`${ACCOUNTS_BASE}/api/build-info`),
    javaVersion: () => axios.get(`${ACCOUNTS_BASE}/api/java-version`),
    contactInfo: () => axios.get(`${ACCOUNTS_BASE}/api/contact-info`),
    refreshConfig: () => axios.post(`${ACCOUNTS_ACTUATOR}/refresh`, {}),
    busRefresh: () => axios.post(`${ACCOUNTS_ACTUATOR}/busrefresh`),
    shutdown: () => axios.post(`${ACCOUNTS_ACTUATOR}/shutdown`),
  },

  // Cards Service (port 9000)
  cards: {
    create: (mobileNumber) => axios.post(`${CARDS_BASE}/api/create`, {}, { params: { mobileNumber } }),
    fetch: (mobileNumber) => axios.get(`${CARDS_BASE}/api/fetch`, { params: { mobileNumber } }),
    update: (data) => axios.put(`${CARDS_BASE}/api/update`, data),
    delete: (mobileNumber) => axios.delete(`${CARDS_BASE}/api/delete`, { params: { mobileNumber } }),
    buildInfo: () => axios.get(`${CARDS_BASE}/api/build-info`),
    javaVersion: () => axios.get(`${CARDS_BASE}/api/java-version`),
    contactInfo: () => axios.get(`${CARDS_BASE}/api/contact-info`),
    refreshConfig: () => axios.post(`${CARDS_ACTUATOR}/refresh`, {}),
    shutdown: () => axios.post(`${CARDS_ACTUATOR}/shutdown`),
  },

  // Loans Service (port 8090)
  loans: {
    create: (mobileNumber) => axios.post(`${LOANS_BASE}/api/create`, {}, { params: { mobileNumber } }),
    fetch: (mobileNumber) => axios.get(`${LOANS_BASE}/api/fetch`, { params: { mobileNumber } }),
    update: (data) => axios.put(`${LOANS_BASE}/api/update`, data),
    delete: (mobileNumber) => axios.delete(`${LOANS_BASE}/api/delete`, { params: { mobileNumber } }),
    buildInfo: () => axios.get(`${LOANS_BASE}/api/build-info`),
    javaVersion: () => axios.get(`${LOANS_BASE}/api/java-version`),
    contactInfo: () => axios.get(`${LOANS_BASE}/api/contact-info`),
    refreshConfig: () => axios.post(`${LOANS_ACTUATOR}/refresh`, {}),
    shutdown: () => axios.post(`${LOANS_ACTUATOR}/shutdown`),
  },

  // Config Server (port 8071)
  config: {
    encrypt: (text) => axios.post(`${CONFIG_BASE}/encrypt`, text, { 
      headers: { 'Content-Type': 'text/plain' } 
    }),
    decrypt: (encrypted) => axios.post(`${CONFIG_BASE}/decrypt`, encrypted, { 
      headers: { 'Content-Type': 'text/plain' } 
    }),
  },

  // Eureka Server (port 8070)
  eureka: {
    getApps: (appName = 'cards') => 
      axios.get(`${EUREKA_BASE}/eureka/apps/${appName}`, { 
        headers: { 'Accept': 'application/json' } 
      }),
  },

  // Gateway Server (port 8072)
  gateway: {
    createAccount: (data, useEazybank = false, token = null) => {
      const url = useEazybank 
        ? `${GATEWAY_BASE}/eazybank/accounts/api/create`
        : `${GATEWAY_BASE}/accounts/api/create`;
      const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
      return axios.post(url, data, { headers });
    },
    fetchAccount: (mobileNumber, useEazybank = false) => {
      const url = useEazybank
        ? `${GATEWAY_BASE}/eazybank/accounts/api/fetch`
        : `${GATEWAY_BASE}/accounts/api/fetch`;
      return axios.get(url, { params: { mobileNumber } });
    },
    createCard: (mobileNumber, token = null) => {
      const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
      return axios.post(`${GATEWAY_BASE}/eazybank/cards/api/create`, {}, { 
        params: { mobileNumber },
        headers 
      });
    },
    createLoan: (mobileNumber, token = null) => {
      const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
      return axios.post(`${GATEWAY_BASE}/eazybank/loans/api/create`, {}, { 
        params: { mobileNumber },
        headers 
      });
    },
    fetchCustomerDetails: (mobileNumber) => 
      axios.get(`${GATEWAY_BASE}/eazybank/accounts/api/fetchCustomerDetails`, { 
        params: { mobileNumber } 
      }),
    contactInfo: (service) => 
      axios.get(`${GATEWAY_BASE}/eazybank/${service}/api/contact-info`),
    buildInfo: (service) => 
      axios.get(`${GATEWAY_BASE}/eazybank/${service}/api/build-info`),
    javaVersion: (service) => 
      axios.get(`${GATEWAY_BASE}/eazybank/${service}/api/java-version`),
  },

  // KeyCloak (port 7080)
  keycloak: {
    getClientCredentialsToken: (clientId, clientSecret, scope = 'openid email profile') => {
      const params = new URLSearchParams();
      params.append('grant_type', 'client_credentials');
      params.append('client_id', clientId);
      params.append('client_secret', clientSecret);
      params.append('scope', scope);
      return axios.post(`${KEYCLOAK_BASE}/realms/master/protocol/openid-connect/token`, params, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });
    },
  },

  // Message Service (port 9010)
  messages: {
    sendEmail: (data) => axios.post(`${MESSAGES_BASE}/email`, data),
    sendSms: (data) => axios.post(`${MESSAGES_BASE}/sms`, data),
    sendEmailSms: (data) => axios.post(`${MESSAGES_BASE}/emailsms`, data),
  },
};

export default api;

