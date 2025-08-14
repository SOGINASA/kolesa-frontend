// services/api.js - Базовый API клиент
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Интерцептор для добавления токена авторизации
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Интерцептор для обработки ответов
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Токен истек, перенаправляем на авторизацию
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/auth';
    }
    
    if (error.response?.status === 403) {
      // Недостаточно прав
      console.error('Недостаточно прав доступа');
    }
    
    return Promise.reject(error);
  }
);

export default api;

// services/listings.js - Сервис для работы с объявлениями
export const listingsService = {
  // Получить рекомендуемые объявления
  getFeatured: async (limit = 6) => {
    try {
      const response = await api.get(`/listings`, {
        params: {
          is_featured: true,
          limit: limit,
          status: 'active'
        }
      });
      return response.data.listings || [];
    } catch (error) {
      console.error('Ошибка получения рекомендуемых объявлений:', error);
      throw error;
    }
  },

  // Поиск объявлений с фильтрами
  search: async (filters = {}) => {
    try {
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => 
          value !== '' && value !== null && value !== undefined
        )
      );

      const response = await api.get('/listings', {
        params: {
          ...cleanFilters,
          status: 'active'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Ошибка поиска объявлений:', error);
      throw error;
    }
  },

  // Получить объявление по ID
  getById: async (id) => {
    try {
      const response = await api.get(`/listings/${id}`);
      return response.data;
    } catch (error) {
      console.error('Ошибка получения объявления:', error);
      throw error;
    }
  },

  // Увеличить счетчик просмотров
  incrementView: async (id) => {
    try {
      await api.post(`/listings/${id}/view`);
    } catch (error) {
      console.error('Ошибка увеличения просмотров:', error);
    }
  },

  // Добавить/удалить из избранного
  toggleFavorite: async (id, isFavorite) => {
    try {
      if (isFavorite) {
        await api.post(`/listings/${id}/favorite`);
      } else {
        await api.delete(`/listings/${id}/favorite`);
      }
    } catch (error) {
      console.error('Ошибка работы с избранным:', error);
      throw error;
    }
  },

  // Получить статистику
  getStats: async () => {
    try {
      const response = await api.get('/listings/stats');
      return response.data;
    } catch (error) {
      console.error('Ошибка получения статистики:', error);
      return {
        total_listings: 0,
        total_users: 0,
        total_views: 0
      };
    }
  }
};