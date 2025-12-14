import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';  // 引入全局样式
import App from './App';  // 导入 App 组件
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();
