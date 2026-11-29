import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../api';
import type { Appliance } from '../../api/Api';
import { mockAppliances } from '../../mockData';
import type { RootState } from '../index';

interface ApplianceState {
  items: Appliance[];
  status: 'idle' | 'loading' | 'failed';
}

const initialState: ApplianceState = {
  items: [],
  status: 'idle',
};

// Получение списка с учетом фильтра
export const fetchAppliances = createAsyncThunk(
  'appliances/fetch',
  async (minPower: number, { getState, rejectWithValue }) => {
    const state = getState() as RootState;
    
    // 1. ЛОГИКА ДЛЯ ГОСТЯ: Если пользователь не авторизован, 
    // сразу отдаем моки с Холодильником, даже не дергая бэкенд
    if (!state.auth.isAuthenticated) {
      return mockAppliances.filter((item) => item.power >= minPower);
    }

    // 2. ЛОГИКА ДЛЯ АВТОРИЗОВАННОГО: Идем на бэкенд
    try {
      const response = await api.api.getAppliancesApiAppliancesGet({ minPower });
      
      // ПРИНУДИТЕЛЬНАЯ ЗАМЕНА: Проходимся по данным из БД.
      // Если находим "Супер Чайник", подменяем его на "Холодильник Samsung"
      let fetchedItems = response.data;
      fetchedItems = fetchedItems.map(item => {
        if (item.name === 'Супер Чайник') {
          return { 
            ...mockAppliances[0], // Берем данные холодильника
            id: item.id // Оставляем старый ID, чтобы кнопка "Удалить" работала
          };
        }
        return item;
      });
      
      return fetchedItems;
    } catch (error) {
      return rejectWithValue('Ошибка загрузки данных');
    }
  }
);

// Добавление услуги
export const addAppliance = createAsyncThunk(
  'appliances/add',
  async (newItem: Omit<Appliance, 'id' | 'likes'>, { dispatch }) => {
    await api.api.addApplianceApiAppliancesPost({ ...newItem, id: 0 } as Appliance);
    dispatch(fetchAppliances(0));
  }
);

// Удаление услуги
export const deleteAppliance = createAsyncThunk(
  'appliances/delete',
  async (id: number, { dispatch }) => {
    await api.api.deleteApplianceApiAppliancesItemIdDelete(id);
    dispatch(fetchAppliances(0));
  }
);

// Лайк услуги
export const likeAppliance = createAsyncThunk(
  'appliances/like',
  async (id: number, { dispatch }) => {
    await api.api.likeApplianceApiAppliancesItemIdLikePost(id);
    dispatch(fetchAppliances(0));
  }
);

const applianceSlice = createSlice({
  name: 'appliances',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAppliances.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchAppliances.fulfilled, (state, action) => {
        state.status = 'idle';
        state.items = action.payload;
      })
      .addCase(fetchAppliances.rejected, (state) => {
        state.status = 'failed';
      });
  },
});

export default applianceSlice.reducer;
