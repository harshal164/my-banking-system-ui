const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  // Proxy for Accounts Service (port 8080) - API endpoints
  app.use(
    '/accounts-api',
    createProxyMiddleware({
      target: 'http://localhost:8080',
      changeOrigin: true,
      pathRewrite: {
        '^/accounts-api': '', // Remove prefix, keep the rest of the path
      },
    })
  );

  // Proxy for Accounts Service (port 8080) - Actuator endpoints
  app.use(
    '/accounts-actuator',
    createProxyMiddleware({
      target: 'http://localhost:8080',
      changeOrigin: true,
      pathRewrite: {
        '^/accounts-actuator': '', // Remove prefix, keep the rest of the path
      },
    })
  );

  // Proxy for Cards Service (port 9000) - API endpoints
  app.use(
    '/cards-api',
    createProxyMiddleware({
      target: 'http://localhost:9000',
      changeOrigin: true,
      pathRewrite: {
        '^/cards-api': '', // Remove prefix, keep the rest of the path
      },
    })
  );

  // Proxy for Cards Service (port 9000) - Actuator endpoints
  app.use(
    '/cards-actuator',
    createProxyMiddleware({
      target: 'http://localhost:9000',
      changeOrigin: true,
      pathRewrite: {
        '^/cards-actuator': '', // Remove prefix, keep the rest of the path
      },
    })
  );

  // Proxy for Loans Service (port 8090) - API endpoints
  app.use(
    '/loans-api',
    createProxyMiddleware({
      target: 'http://localhost:8090',
      changeOrigin: true,
      pathRewrite: {
        '^/loans-api': '', // Remove prefix, keep the rest of the path
      },
    })
  );

  // Proxy for Loans Service (port 8090) - Actuator endpoints
  app.use(
    '/loans-actuator',
    createProxyMiddleware({
      target: 'http://localhost:8090',
      changeOrigin: true,
      pathRewrite: {
        '^/loans-actuator': '', // Remove prefix, keep the rest of the path
      },
    })
  );

  // Proxy for Config Server (port 8071)
  app.use(
    '/config',
    createProxyMiddleware({
      target: 'http://localhost:8071',
      changeOrigin: true,
      pathRewrite: {
        '^/config': '', // Remove prefix, keep the rest of the path
      },
    })
  );

  // Proxy for Eureka Server (port 8070)
  app.use(
    '/eureka',
    createProxyMiddleware({
      target: 'http://localhost:8070',
      changeOrigin: true,
      pathRewrite: {
        '^/eureka': '', // Remove prefix, keep the rest of the path
      },
    })
  );

  // Proxy for Gateway Server (port 8072)
  app.use(
    '/gateway',
    createProxyMiddleware({
      target: 'http://localhost:8072',
      changeOrigin: true,
      pathRewrite: {
        '^/gateway': '', // Remove prefix, keep the rest of the path
      },
    })
  );

  // Proxy for KeyCloak (port 7080)
  app.use(
    '/keycloak',
    createProxyMiddleware({
      target: 'http://localhost:7080',
      changeOrigin: true,
      pathRewrite: {
        '^/keycloak': '', // Remove prefix, keep the rest of the path
      },
    })
  );

  // Proxy for Messages Service (port 9010)
  app.use(
    '/messages',
    createProxyMiddleware({
      target: 'http://localhost:9010',
      changeOrigin: true,
      pathRewrite: {
        '^/messages': '', // Remove prefix, keep the rest of the path
      },
    })
  );
};

