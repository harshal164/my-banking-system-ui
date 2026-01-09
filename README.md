# My Banking System

A modern React-based UI application for interacting with all microservices APIs in your banking system.

## Features

- 🏦 **Accounts Service** - Create, fetch, update, and delete accounts
- 💳 **Cards Service** - Manage card operations
- 💰 **Loans Service** - Handle loan operations
- 🚪 **Gateway Server** - Access services through API Gateway
- ⚙️ **Config Server** - Encrypt/decrypt configuration values
- 🔍 **Eureka Server** - View registered microservices
- 🔐 **KeyCloak** - Get authentication tokens
- 📧 **Messages Service** - Send emails and SMS

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- All microservices running on their respective ports:
  - Accounts: `http://localhost:8080`
  - Cards: `http://localhost:9000`
  - Loans: `http://localhost:8090`
  - Config Server: `http://localhost:8071`
  - Eureka Server: `http://localhost:8070`
  - Gateway Server: `http://localhost:8072`
  - KeyCloak: `http://localhost:7080`
  - Messages: `http://localhost:9010`

## Installation

1. Navigate to the project directory:
```bash
cd my-banking-system
```

2. Install dependencies:
```bash
npm install
```

**Note**: The app uses a proxy configuration to avoid CORS issues in development. The `setupProxy.js` file automatically proxies API requests to your backend services, so you don't need to configure CORS on your backend services for development.

## Running the Application

Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Usage

1. **Navigate** between different services using the tabs at the top
2. **Fill in** the required form fields for each operation
3. **Click** the action buttons to make API calls
4. **View** responses in the response section below

### Example: Creating an Account

1. Go to the **Accounts** tab
2. Fill in:
   - Name: `John Doe`
   - Email: `john@example.com`
   - Mobile Number: `1234567890`
3. Click **Create Account**
4. View the response below

### Using Authentication

For endpoints that require authentication:
1. Go to the **KeyCloak** tab
2. Get an access token using Client Credentials
3. Copy the token
4. Use it in the **Gateway** tab when making authenticated requests

## Project Structure

```
my-banking-system/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Accounts.js
│   │   ├── Cards.js
│   │   ├── Loans.js
│   │   ├── Gateway.js
│   │   ├── ConfigServer.js
│   │   ├── EurekaServer.js
│   │   ├── KeyCloak.js
│   │   ├── Messages.js
│   │   ├── ServiceBase.js
│   │   ├── ServiceBase.css
│   │   └── ServiceComponent.css
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## API Endpoints Supported

### Accounts Service (Port 8080)
- POST `/api/create` - Create account
- GET `/api/fetch` - Fetch account by mobile number
- PUT `/api/update` - Update account
- DELETE `/api/delete` - Delete account
- GET `/api/fetchCustomerDetails` - Fetch customer details with correlation ID
- GET `/api/build-info`, `/api/java-version`, `/api/contact-info` - System info
- POST `/actuator/refresh`, `/actuator/busrefresh`, `/actuator/shutdown` - Actuator endpoints

### Cards Service (Port 9000)
- POST `/api/create` - Create card
- GET `/api/fetch` - Fetch card by mobile number
- PUT `/api/update` - Update card
- DELETE `/api/delete` - Delete card
- System info and actuator endpoints

### Loans Service (Port 8090)
- POST `/api/create` - Create loan
- GET `/api/fetch` - Fetch loan by mobile number
- PUT `/api/update` - Update loan
- DELETE `/api/delete` - Delete loan
- System info and actuator endpoints

### Gateway Server (Port 8072)
- Routes to accounts, cards, and loans services
- Supports `/eazybank` prefix
- Supports bearer token authentication

### Config Server (Port 8071)
- POST `/encrypt` - Encrypt text
- POST `/decrypt` - Decrypt encrypted text

### Eureka Server (Port 8070)
- GET `/eureka/apps/{appName}` - Get registered applications

### KeyCloak (Port 7080)
- POST `/realms/master/protocol/openid-connect/token` - Get access token

### Messages Service (Port 9010)
- POST `/email` - Send email
- POST `/sms` - Send SMS
- POST `/emailsms` - Send both email and SMS

## Building for Production

To create a production build:

```bash
npm run build
```

This creates an optimized build in the `build` folder.

## Troubleshooting

### CORS Issues
The app uses a proxy configuration (`setupProxy.js`) to handle CORS automatically in development. If you still encounter CORS errors:
1. Make sure you've installed `http-proxy-middleware` (it's in package.json)
2. Restart your React dev server after installing dependencies
3. The proxy automatically routes requests through the React dev server to avoid CORS

### Connection Errors
Make sure all microservices are running and accessible on their respective ports:
- Accounts: `http://localhost:8080`
- Cards: `http://localhost:9000`
- Loans: `http://localhost:8090`
- Config Server: `http://localhost:8071`
- Eureka Server: `http://localhost:8070`
- Gateway Server: `http://localhost:8072`
- KeyCloak: `http://localhost:7080`
- Messages: `http://localhost:9010`

### Authentication Errors
Verify that your KeyCloak credentials are correct and the server is running.

## License

This project is for educational purposes.

