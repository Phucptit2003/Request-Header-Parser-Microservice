const express = require('express');
const cors = require('cors');
const path = require('path');


const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// API endpoint: /api/whoami
app.get('/api/whoami', (req, res) => {
// X-Forwarded-For header may contain client IPs when behind proxy
const ipaddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress || req.ip;
const language = req.headers['accept-language'] || '';
const software = req.headers['user-agent'] || '';


res.json({ ipaddress, language, software });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
console.log(`Server listening on port ${PORT}`);
});