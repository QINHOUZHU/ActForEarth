import React, { useState } from 'react';
import './App.css';  // 导入样式
import SignUpPage from './components/SignUpPage';  // 引入注册页面
import TaskList from './components/TaskList';      // 引入任务列表页面
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';  // 使用 React Router 路由

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);  // 控制登录状态

  const handleLogin = () => {
    setIsLoggedIn(true);  // 设置为已登录状态
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<SignUpPage onLogin={handleLogin} />} />  {/* 注册页面 */}
        <Route path="/tasklist" element={isLoggedIn ? <TaskList /> : <SignUpPage onLogin={handleLogin} />} />  {/* 任务列表页面 */}
      </Routes>
    </Router>
  );
}

export default App;
