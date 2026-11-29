import React, { useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../store/slices/authSlice';
import { useNavigate } from 'react-router-dom';

export const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); // Сбрасываем старую ошибку
    
    try {
      // ВОЗВРАЩАЕМ СТАРЫЙ ПУТЬ КАК БЫЛО В ВАШЕМ ИСХОДНОМ КОДЕ
      const res = await axios.post('/api/login', { username, password }, { withCredentials: true });
      dispatch(loginSuccess(res.data.username || username));
      navigate('/');
    } catch (err: any) {
      // Выводим настоящую ошибку в консоль браузера, чтобы понять причину
      console.error('Ошибка авторизации:', err.response || err.message);
      
      if (err.response?.status === 404) {
        setError('Ошибка 404: Бэкенд не знает такой адрес (/api/login)');
      } else if (err.response?.status === 401) {
        setError('Неверный логин или пароль (401 Unauthorized)');
      } else {
        setError('Ошибка подключения к серверу. Запущен ли FastAPI?');
      }
    }
  };

  return (
    <div style={{ padding: '16px', maxWidth: '400px', margin: '0 auto' }}>
      <h1>Вход</h1>
      {error && <p style={{ color: '#d32f2f', fontSize: '14px', marginBottom: '10px' }}>{error}</p>}
      <form onSubmit={handleLogin} className="appliance-form">
        <div className="form-section">
          <label>Логин</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <label>Пароль</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit">Войти</button>
      </form>
    </div>
  );
};
