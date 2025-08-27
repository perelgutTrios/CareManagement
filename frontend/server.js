// Simple Node.js static server for frontend
const express = require('express');
const path = require('path');
const app = express();
const PORT = 8081;

app.use(express.static(path.join(__dirname)));

app.listen(PORT, () => {
  console.log(`Frontend server running at http://localhost:${PORT}`);
});
