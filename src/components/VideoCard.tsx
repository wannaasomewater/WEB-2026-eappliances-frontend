import React from 'react';
import { Badge, Button } from 'react-bootstrap';
import type { ElectricalAppliance } from '../types';

interface VideoCardProps {
  appliance: ElectricalAppliance;
  onNext: () => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ appliance, onNext }) => {
  // Используем дефолтную картинку, чтобы не было черного экрана, если видео нет
  return (
    <div className="position-relative w-100 h-100 bg-dark d-flex flex-column justify-content-end" style={{ minHeight: '100vh' }}>
      <div className="p-4 text-white" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)' }}>
        <h3 className="fw-bold mb-1">{appliance.name || 'Без названия'}</h3>
        <div className="d-flex gap-2 mb-3">
          <Badge bg="secondary">Мощность: {appliance.power || 0} Вт</Badge>
          <Badge bg="secondary">Частота: {appliance.frequency || 0} Гц</Badge>
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0 text-white fw-bold">{appliance.price || 0} ₽</h5>
          <Button variant="light" className="rounded-circle" onClick={onNext}>
            ➡️
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;