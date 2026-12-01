import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import { fetchAppliances, likeAppliance } from '../store/slices/applianceSlice';

export const FeedPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, status } = useSelector((state: RootState) => state.appliances);
  const { minPower } = useSelector((state: RootState) => state.filter);
  
  const [searchParams] = useSearchParams();
  const idParam = searchParams.get('id');

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    dispatch(fetchAppliances(minPower));
  }, [dispatch, minPower]);

  useEffect(() => {
    if (idParam && items.length > 0) {
      const index = items.findIndex(item => item.id === Number(idParam));
      if (index !== -1) {
        setCurrentIndex(index);
      }
    }
  }, [idParam, items]);

  if (status === 'loading') {
    return <div style={{ textAlign: 'center', marginTop: '50px', color: '#fff' }}>Загрузка...</div>;
  }

  if (!items || items.length === 0) {
    return <div style={{ padding: '20px' }}>Нет данных для отображения.</div>;
  }

  const currentItem = items[currentIndex] || items[0];
  const videoSrc = currentItem.video || '';

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const handleLike = () => {
    if (currentItem.id) {
      dispatch(likeAppliance(currentItem.id));
    }
  };

  return (
    <div className="video-feed-container">
      {videoSrc ? (
        <video src={videoSrc} autoPlay loop muted playsInline className="feed-video" />
      ) : (
         <div style={{ width: '100%', height: '100%', backgroundColor: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>Видео нет</div>
      )}
      
      <div className="feed-overlay">
        <div className="feed-left">
          <h2>{currentItem.name}</h2>
          <p className="feed-description">
            Электрический прибор. Мощность {currentItem.power} Вт. 
            Частота {currentItem.frequency} Гц. <span className="read-more">ещё</span>
          </p>
        </div>

        <div className="feed-right">
          <div className="action-item">
            <div className="action-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#FC8500" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <span>{currentItem.power} Вт</span>
          </div>

          <div className="action-item">
            <div className="action-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FC8500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <span>{currentItem.frequency} Гц</span>
          </div>

          <div className="action-item" onClick={handleLike} style={{ cursor: 'pointer' }}>
            <div className="action-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#E53935" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <span>{currentItem.likes ?? 0}</span>
          </div>

          <div className="action-item" onClick={handleNext} style={{ cursor: 'pointer', marginTop: '16px' }}>
            <div className="action-icon" style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '50%', padding: '8px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 4 15 12 5 20 5 4"></polygon>
                <line x1="19" y1="5" x2="19" y2="19"></line>
              </svg>
            </div>
            <span>Далее</span>
          </div>
        </div>
      </div>
    </div>
  );
};
