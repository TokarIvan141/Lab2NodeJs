const http = require('http');

const EXPECTED_TOKEN = 'Bearer ekV5Rk4wMlgvYVpCbmp5WUh5bHVPMktwMzktY05QeDRjT3FlWlNiUTJhbVpraHc5d3Y5a3YtU2pM';
const PORT = 3000;

const server = http.createServer((req, res) => {
    const authHeader = req.headers['authorization'];

    if (authHeader === EXPECTED_TOKEN) {
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Успіх: Авторизація пройдена!');
    } else {
        res.writeHead(401, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Помилка: Невірний або відсутній токен авторизації.');
    }
});

server.listen(PORT, () => {
    console.log(`Task 1 Server running on port ${PORT}`);
});