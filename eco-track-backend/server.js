const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 5000;

app.use(cors());  // 启用 CORS 支持
app.use(bodyParser.json());  // 解析 JSON 请求体

let users = [];  // 用于存储用户信息的数组

// 处理注册请求的路由
app.post('/api/signup', (req, res) => {
  const { email, password } = req.body;

  console.log('Received signup request:', req.body);  // 输出收到的请求数据

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  // 检查用户是否已经存在
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  // 创建新用户
  const newUser = { email, password };
  users.push(newUser);  // 保存新用户
  console.log('New user registered:', newUser);

  // 返回成功消息
  res.status(201).json({ message: 'User created successfully' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});



