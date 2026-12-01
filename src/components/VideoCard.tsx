import React from 'react';

interface VideoCardProps {
  appliance: any;
  onNext: () => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ appliance, onNext }) => {
  const BASE_URL = import.meta.env.BASE_URL;

  // Функция, которая автоматически чинит пути к файлам
  const getMediaUrl = (url: string | undefined, defaultFolder: string = 'assets') => {
    if (!url) return '';
    if (url.startsWith('http')) return url; 
    if (url.startsWith(BASE_URL)) return url; 
    
    // Если бэкенд прислал просто "refrigerator.mp4", достаем имя файла и делаем правильный путь
    const filename = url.split('/').pop();
    return `${BASE_URL}${defaultFolder}/${filename}`;
  };

  const videoSrc = getMediaUrl(appliance?.video);

  return (
    <div className="video-card" style={{ position: 'relative', width: '100%', height: '100vh', backgroundColor: 'black', overflow: 'hidden' }}>
      {videoSrc ? (
        <video 
          src={videoSrc} 
          autoPlay 
          loop 
          muted 
          playsInline 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <div style={{ color: 'white', textAlign: 'center', paddingTop: '50%' }}>Видео нет</div>
      )}
      
      {/* Остальной UI */}
      <div style={{ position: 'absolute', bottom: '80px', left: '20px', color: 'white', zIndex: 10 }}>
        <h2 style={{ margin: '0 0 10px 0' }}>{appliance?.name}</h2>
        <p style={{ margin: '0 0 10px 0' }}>{appliance?.description || 'Электрический прибор.'}</p>
        <p style={{ margin: '0', fontSize: '14px' }}>Мощность {appliance?.power} Вт. Частота {appliance?.frequency} Гц.</p>
      </div>

      <div style={{ position: 'absolute', bottom: '80px', right: '20px', color: 'white', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontSize: '24px' }}>⚡</span>
          <p style={{ margin: 0, fontSize: '12px' }}>{appliance?.power} Вт</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontSize: '24px' }}>💲</span>
          <p style={{ margin: 0, fontSize: '12px' }}>{appliance?.frequency} Гц</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontSize: '24px' }}>❤️</span>
          <p style={{ margin: 0, fontSize: '12px' }}>{appliance?.likes}</p>
        </div>
        <button onClick={onNext} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '10px', borderRadius: '50%', cursor: 'pointer' }}>
          ▶
        </button>
      </div>
    </div>
  );
};
