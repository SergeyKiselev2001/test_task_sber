// server.js
const http = require('http');
const url = require('url');

const options = Array.from({ length: 1000 }, (_, i) => ({
  name: String(i + 1),
  value: String(i + 1),
}));

// Создаем сервер
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true); // разбираем URL
  const pathname = parsedUrl.pathname;

  // Разрешаем CORS для всех доменов (можно указать конкретный)
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204); // No Content
    res.end();
    return;
  }

  if (req.method === 'GET' && pathname === '/options/for/select') {
    res.writeHead(200, { 'Content-Type': 'application/json;  charset=utf-8' });
    res.end(JSON.stringify(options));
    return;
  }
  
  if (req.method === 'POST' && pathname === '/selected/option') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);

        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(
          JSON.stringify({
            message: `Выбранная опция ${data.option} успешно принята.`,
          })
        );
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Некорректный JSON' }));
      }
    });

    return;
  }
});

// Запуск сервера на порту 3001
const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});