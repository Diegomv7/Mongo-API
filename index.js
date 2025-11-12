// index.js
const express = require('express');
const routerApi = require('./routes/rutas.js');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const { logErrors, errorHandler } = require('./middlewares/errorHandler.js');
const setupSwagger = require('./swagger.js');

const app = express();

const port = 3000;
app.use(express.json());
app.use(cors());
app.use(bodyParser.json());

app.use(logErrors);
app.use(errorHandler);
setupSwagger(app);

routerApi(app);

app.get('/', (req, res) => {
  res.send('Hello Siuuu!');
});

mongoose.connect('mongodb+srv://diego_db_user:afB7s1AK96fIAUKm@georef-map.vfu1gpa.mongodb.net/?retryWrites=true&w=majority&appName=georef-map')
.then(() => {
    console.log('Conexión a MongoDB exitosa');
})
.catch(err => {
    console.error('No se puede conectar a MongoDB:', err);
});

app.listen(port, () => {
  console.log("El servidor trabaja en el puerto: " + port)
  console.log("http://localhost:" + port)
  console.log("http://localhost:" + port + "/api-docs")
});
