import { Api } from './Api';

export const api = new Api({
  // Оставляем пустым, так как в сгенерированных методах пути уже начинаются с /api/
  baseURL: '', 
  withCredentials: true, // Важно для сессионных cookie
});
