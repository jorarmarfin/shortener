const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const routesPath = path.join(__dirname, 'routes.json');

app.get('/', (req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.send('<h1>Bienvenido al acortador de URLs</h1><p>El servicio está funcionando correctamente.</p>');
});

app.get('/:code', (req, res) => {
  fs.readFile(routesPath, 'utf8', (err, data) => {
    if (err) {
      console.error("Error reading routes.json:", err);
      return res.status(500).send('Error interno del servidor');
    }

    const routes = JSON.parse(data);
    const destination = routes[req.params.code];

    if (destination) {
      res.redirect(301, destination);
    } else {
      res.status(404).send('404 - Código no encontrado');
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor de redirección escuchando en el puerto ${PORT}`);
});
