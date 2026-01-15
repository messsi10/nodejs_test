const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Ендпоінт health
app.get('/health', (req, res) => {
  res.json({
    status: 'UP',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    pod_name: process.env.POD_NAME || 'local-mac' // імітація імені поду для тестування
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Сервіс запущено на порту ${PORT}`);
});