const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.get('/', (_, res) => res.json({ app: 'demo-app', message: 'Hello from Kubernetes via Helm ■' }));
app.get('/healthz', (_, res) => res.status(200).send('OK'));
app.listen(port, '0.0.0.0', () => { console.log(`demo-app listening on port ${port}`); });
