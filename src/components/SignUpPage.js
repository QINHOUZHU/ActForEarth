import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';  // 使用 React Router 的导航
import { playClickSound } from '../audioManager';  // 导入音频管理功能

const SignUpPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();  // 用于页面跳转

  const handleSignUp = () => {
    if (email && password) {
      onLogin();  // 登录成功后设置为已登录
      playClickSound();  // 播放点击音效
      navigate('/tasklist');  // 跳转到任务列表页面
    } else {
      alert('Please enter a valid email and password!');
    }
  };

  return (
    <div className="container">
      <h1>ActForEarth</h1>  {/* 添加标题 */}
      <h2>Sign Up</h2>
      <div>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <button onClick={handleSignUp}>Create Account</button>
      </div>
      <div className="green-dot"></div>  {/* 添加绿色点缀 */}
    </div>
  );
};

export default SignUpPage;

