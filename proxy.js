const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(bodyParser.json());

const RENDER_API = 'https://api-gps-bo4s.onrender.com/ubicacion';

app.post('/ubicacion', async (req, res) => {
  try {
    const response = await axios.post(RENDER_API, req.body);
    res.status(response.status).send(response.data);
  } catch (err) {
    console.error('Error al reenviar:', err.message);
    res.status(500).send('❌ Error reenviando al servidor Render');
  }
});

app.get('/', (req, res) => {
  res.send('🚀 Proxy funcionando');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`🌐 Proxy escuchando en puerto ${port}`);
});
