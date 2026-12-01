import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import type { Appliance } from '../api/Api';
import { deleteAppliance, likeAppliance } from '../store/slices/applianceSlice';

interface Props {
  appliance: Appliance;
}

export const ApplianceCard: React.FC<Props> = ({ appliance }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { status } = useSelector((state: RootState) => state.appliances);

  const getImageUrl = (path?: string | null) => {
    if (!path) return 'https://placehold.co/300x200?text=No+Image';
    if (path.startsWith('data:') || path.startsWith('http') || path.startsWith('blob:')) return path;
    if (path.includes('text=')) return `https://placehold.co/${path}`;
    if (path.startsWith('/')) return path;
    return `/s3/buckets/${path}`;
  };

  const imageUrl = getImageUrl(appliance.image);

  return (
    // Оборачиваем всю карточку в Link. При клике он сам поменяет URL.
    <Link to={`/?id=${appliance.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
      <div className="appliance-card">
        <div className="image-container" style={{ width: '100%', height: '150px', overflow: 'hidden', backgroundColor: '#f0f0f0' }}>
          <img
            className="appliance-image"
            src={imageUrl}
            alt={appliance.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://placehold.co/300x200?text=No+Image';
            }}
          />
        </div>
        
        <div className="appliance-info">
          <h3>{appliance.name}</h3>
          
          <div className="info-row">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#FC8500" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
            <span>{appliance.power} Вт | {appliance.frequency} Гц</span>
          </div>

          <div className="info-row" style={{ marginBottom: '8px' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#E53935" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span>{appliance.likes ?? 0}</span>
          </div>

          {isAuthenticated && (
            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
              <button
                className="btn-action"
                style={{ padding: '4px 8px', fontSize: '12px', flex: 1 }}
                disabled={status === 'loading'}
                onClick={(e) => {
                  e.preventDefault(); // Останавливаем переход по ссылке при клике на кнопку
                  e.stopPropagation();
                  dispatch(likeAppliance(appliance.id));
                }}
              >
                Лайк
              </button>
              <button
                className="btn-action"
                style={{ backgroundColor: '#d32f2f', padding: '4px 8px', fontSize: '12px', flex: 1 }}
                disabled={status === 'loading'}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  dispatch(deleteAppliance(appliance.id));
                }}
              >
                Удалить
              </button>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};
