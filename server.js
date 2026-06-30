const express = require('express');
const path = require('path');
const UAParser = require('ua-parser-js');

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json());

app.get('/instadrive', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/log-data', (req, res) => {
    const userIP = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const rawUserAgent = req.headers['user-agent'];
    const hardware = req.body;

    const parser = new UAParser();
    parser.setUA(rawUserAgent);
    const result = parser.getResult();

    console.log(`\n================ TELEMETRY REPORT ================`);
    console.log(`[+] Public Network IP  : \e[1;33m${userIP}\e[0m`);
    console.log(`[+] Operating System   : ${result.os.name || 'Unknown'} ${result.os.version || ''}`);
    console.log(`[+] Browser Client     : ${result.browser.name || 'Unknown'}`);
    console.log(`[+] Device Vendor      : ${result.device.vendor || 'Generic Device'}`);
    console.log(`[+] Device Model       : ${result.device.model || 'Unknown Model'}`);
    console.log(`[+] Screen Resolution  : ${hardware.screenWidth}x${hardware.screenHeight}`);
    console.log(`==================================================\n`);

    res.sendStatus(200);
});

app.listen(PORT, () => {
    console.log(`\n\e[1;32m[✓] Telemetry Engine active on Port ${PORT}\e[0m`);
});
