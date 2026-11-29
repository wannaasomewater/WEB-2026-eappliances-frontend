import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import { fetchAppliances } from '../store/slices/applianceSlice';
import { setMinPower } from '../store/slices/filterSlice';
import { ApplianceCard } from '../components/ApplianceCard';

export const GridPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { minPower } = useSelector((state: RootState) => state.filter);
  const { items, status } = useSelector((state: RootState) => state.appliances);

  // Применяем фильтр вручную по кнопке (чтобы не спамить запросами при движении ползунка)
  const applyFilter = () => {
    dispatch(fetchAppliances(minPower));
  };

  useEffect(() => {
    dispatch(fetchAppliances(minPower));
  }, [dispatch]); // Убрали minPower из зависимостей, чтобы не грузить при каждом движении

  return (
    <div style={{ padding: '16px' }}>
      <h1>Электроприборы</h1>
      
      <div className="form-section">
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Макс. мощность: <span style={{ color: 'var(--primary-color)' }}>{minPower} Вт</span>
        </label>
        
        <input
          type="range"
          min={0}
          max={3000}
          step={100}
          value={minPower}
          onChange={(e) => dispatch(setMinPower(Number(e.target.value)))}
        />
        
        <button 
          onClick={applyFilter}
          className="btn-action" 
          style={{ width: 'auto', padding: '8px 24px', borderRadius: '8px' }}
        >
          Применить
        </button>
      </div>

      {status === 'loading' ? (
        <p>Загрузка...</p>
      ) : (
        <div className="appliances-grid">
          {items.length > 0 ? (
            items.map((item) => <ApplianceCard key={item.id} appliance={item} />)
          ) : (
            <p>Ничего не найдено.</p>
          )}
        </div>
      )}
    </div>
  );
};
