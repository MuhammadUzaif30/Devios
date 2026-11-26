const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Hello from the DevIOS pipeline! v1'));
app.get('/health', (req, res) => res.json({ status: 'ok' }));

module.exports = app;