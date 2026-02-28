const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('<h1>안녕 친구</h1>');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`서버 실행: http://localhost:${PORT}`));