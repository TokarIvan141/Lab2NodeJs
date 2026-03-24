const http = require('http');
const fs = require('fs');
const zlib = require('zlib');
const path = require('path');

const INPUT_FILE = path.join(__dirname, 'test.txt');

const options = {
    hostname: 'localhost',
    port: 3001,
    path: '/',
    method: 'POST',
    headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Encoding': 'gzip'
    }
};

const req = http.request(options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        console.log('Відповідь від сервера:', data);
    });
});

req.on('error', (e) => {
    console.error(`Помилка з'єднання: ${e.message}`);
});

const readStream = fs.createReadStream(INPUT_FILE);
const gzip = zlib.createGzip();

readStream.pipe(gzip).pipe(req);