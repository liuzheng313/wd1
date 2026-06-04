const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());

// ============ API Routes (before static) ============

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username === '20260605' && password === '563152') {
    res.json({ success: true, token: 'wangdan-birthday-2025', message: '亲爱的王丹，欢迎回来！' });
  } else {
    res.json({ success: false, message: '账号或密码错误，再想想？' });
  }
});

app.get('/api/verify', (req, res) => {
  const token = req.query.token;
  if (token === 'wangdan-birthday-2025') {
    res.json({ valid: true });
  } else {
    res.json({ valid: false });
  }
});

// ============ Static Files ============
app.use(express.static(__dirname));

// Root → login page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '王丹.html'));
});

// ============ Start ============
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🌸 王丹生日快乐网站已启动 → http://localhost:${PORT}`);
});
