const http = require('http');
const fs = require('fs');
const zlib = require('zlib');
const path = require('path');

const PORT = 3001;
const OUTPUT_FILE = path.join(__dirname, 'received_file.txt');

const server = http.createServer((req, res) => {
    if (req.method === 'POST') {
        const writeStream = fs.createWriteStream(OUTPUT_FILE);
        const unGzip = zlib.createGunzip();

        req.pipe(unGzip).pipe(writeStream);

        writeStream.on('finish', () => {
            res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Успіх: Файл отримано, розпаковано та збережено!');
        });

        writeStream.on('error', (err) => {
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Помилка: Не вдалося зберегти файл.');
        });
    } else {
        res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Будь ласка, використовуйте POST метод.');
    }
});

server.listen(PORT, () => {
    console.log(`Task 2 Server running on port ${PORT}`);
});