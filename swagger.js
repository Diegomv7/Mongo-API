//Swagger.js
const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

//Configuracion de swagger
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Documentaicon de la API',
    version: '1.0.0',
    description: 'Documentacion de la API con Swagger',
  },
  servers: [
    {
      url: 'http://localhost:3000', //URL base de la API
      description: 'Servidor de desarrollo',
    },
  ],
};

const options = {
  swaggerDefinition,
  apis: ['./routes/*.js'], //Archivos donde se encuentran las rutas
};

const swaggerSpec = swaggerJSDoc(options);

function setupSwagger(app) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

module.exports = setupSwagger;
