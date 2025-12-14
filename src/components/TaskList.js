import React, { useState, useEffect } from 'react';

const TaskList = () => {
  const [audio, setAudio] = useState(null);  // 用 useState 来保持音频对象
  const [isPlaying, setIsPlaying] = useState(false);  // 控制音频播放状态

  // 使用 useEffect 只在组件第一次渲染时创建音频对象
  useEffect(() => {
    const newAudio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');  // 在线音频链接
    setAudio(newAudio);  // 设置音频对象
    return () => {
      newAudio.pause();  // 组件卸载时停止音频
      newAudio.currentTime = 0;  // 重置播放进度
    };
  }, []);  // 空数组表示只在第一次渲染时执行

  // 播放音乐
  const handlePlayMusic = () => {
    if (audio) {
      audio.loop = true;  // 设置音频循环播放
      audio.play();  // 播放音频
      setIsPlaying(true);  // 更新状态为正在播放
    }
  };

  // 停止音乐
  const handleStopMusic = () => {
    if (audio) {
      audio.pause();  // 停止音频
      audio.currentTime = 0;  // 重置音频播放进度
      setIsPlaying(false);  // 更新状态为未播放
    }
  };

  // 任务数据，包括每个任务的图片
  const tasks = [
    {
      id: 1,
      title: 'Task 1: Clean the house',
      description: 'This is the description of the first task. It involves cleaning the house.',
      image: 'https://plus.unsplash.com/premium_photo-1677527434770-97ccde7e157f?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2xlYW4lMjB0aGUlMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D',  // 示例图片链接
    },
    {
      id: 2,
      title: 'Task 2: Complete the project',
      description: 'This task is about completing the ongoing project.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvamVjdHxlbnwwfHwwfHx8MA%3D%3D',
    },
    {
      id: 3,
      title: 'Task 3: Buy groceries',
      description: 'This task requires buying groceries for the week.',
      image: 'https://plus.unsplash.com/premium_photo-1671148804511-6ce80d428567?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fEJ1eSUyMGdyb2Nlcmllc3xlbnwwfHwwfHx8MA%3D%3D',
    },
  ];

  return (
    <div className="task-list-page">
      <h1>Your Task List</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className="task-card">
            <img src={task.image} alt={task.title} />
            <h3>{task.title}</h3>
            <p>{task.description}</p>
          </li>
        ))}
      </ul>

      {/* 播放和停止背景音乐按钮 */}
      {!isPlaying ? (
        <button onClick={handlePlayMusic}>Play Background Music</button>
      ) : (
        <button onClick={handleStopMusic}>Stop Music</button>
      )}
    </div>
  );
};

export default TaskList;



