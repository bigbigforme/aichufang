const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('AI厨房启动成功');
});

app.listen(3000, () => {
  console.log('服务器运行在 http://localhost:3000');
});