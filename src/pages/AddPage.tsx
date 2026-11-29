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
  
  // Храним Base64 строки для отправки на сервер
  const [imageBase64, setImageBase64] = useState<string>('');
  const [videoBase64, setVideoBase64] = useState<string>('');

  // Функция конвертации файла в Base64
  const fileToBase64 = (file: File, callback: (result: string) => void) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => callback(reader.result as string);
    reader.onerror = (error) => console.error('Ошибка чтения файла:', error);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      fileToBase64(file, (base64) => setImageBase64(base64));
    }
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      fileToBase64(file, (base64) => setVideoBase64(base64));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) return alert('Только для авторизованных!');
    
    // Отправляем Base64 строки. Если файлы не выбраны, отправляем пустые строки
    await dispatch(addAppliance({ 
      name, 
      power, 
      frequency, 
      price, 
      image: imageBase64, 
      video: videoBase64 
    }));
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

          <div className="form-section">
            <h3>Медиафайлы</h3>
            
            {/* Зона загрузки фото */}
            <label className="upload-zone">
              <input type="file" accept="image/*" onChange={handleImageChange} />
              {imageBase64 ? (
                <img src={imageBase64} alt="Preview" className="upload-preview" />
              ) : (
                <span>+ Загрузить фото</span>
              )}
            </label>

            {/* Зона загрузки видео */}
            <label className="upload-zone">
              <input type="file" accept="video/*" onChange={handleVideoChange} />
              {videoBase64 ? (
                <video src={videoBase64} className="upload-preview" autoPlay muted loop />
              ) : (
                <span>+ Загрузить видео</span>
              )}
            </label>
          </div>

          <button type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Сохранение...' : 'Добавить'}
          </button>
        </form>
      )}
    </div>
  );
};
