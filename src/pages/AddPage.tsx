import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import { addAppliance } from '../store/slices/applianceSlice';
import { useNavigate } from 'react-router-dom';

export const AddPage: React.FC = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { status } = useSelector((state: RootState) => state.appliances);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [power, setPower] = useState(1000);
  const [frequency, setFrequency] = useState(50);
  const [price, setPrice] = useState(1000);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) return alert('Только для авторизованных!');
    await dispatch(addAppliance({ name, power, frequency, price, image: '', video: '' }));
    navigate('/');
  };

  return (
    <div style={{ padding: '16px' }}>
      <h1>Добавление услуги</h1>
      {!isAuthenticated ? (
        <p style={{ color: '#d32f2f' }}>Войдите, чтобы добавлять услуги.</p>
      ) : (
        <form onSubmit={handleSubmit} className="appliance-form">
          <div className="form-section">
            <h3>Основная информация</h3>
            <label>Название</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            <label>Мощность (Вт)</label>
            <input type="number" value={power} onChange={(e) => setPower(Number(e.target.value))} required />
            <label>Частота (Гц)</label>
            <input type="number" value={frequency} onChange={(e) => setFrequency(Number(e.target.value))} required />
            <label>Цена (₽)</label>
            <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} required />
          </div>
          <button type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Сохранение...' : 'Добавить'}
          </button>
        </form>
      )}
    </div>
  );
};
