// services/auth.js - Аутентификация
export const authService = {
    // Вход в систему
    login: async (credentials) => {
      try {
        const response = await api.post('/auth/login', credentials);
        const { access_token, refresh_token, user } = response.data;
        
        localStorage.setItem('access_token', access_token);
        localStorage.setItem('refresh_token', refresh_token);
        
        return { user, access_token, refresh_token };
      } catch (error) {
        console.error('Ошибка входа:', error);
        throw error;
      }
    },
  
    // Регистрация
    register: async (userData) => {
      try {
        const response = await api.post('/auth/register', userData);
        return response.data;
      } catch (error) {
        console.error('Ошибка регистрации:', error);
        throw error;
      }
    },
  
    // Выход из системы
    logout: async () => {
      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
          await api.post('/auth/logout', { refresh_token: refreshToken });
        }
      } catch (error) {
        console.error('Ошибка выхода:', error);
      } finally {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
      }
    },
  
    // Получить текущего пользователя
    getCurrentUser: async () => {
      try {
        const response = await api.get('/auth/me');
        return response.data.user;
      } catch (error) {
        console.error('Ошибка получения пользователя:', error);
        throw error;
      }
    },
  
    // Обновить токен
    refreshToken: async () => {
      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (!refreshToken) {
          throw new Error('Нет refresh токена');
        }
  
        const response = await api.post('/auth/refresh', {
          refresh_token: refreshToken
        });
  
        const { access_token } = response.data;
        localStorage.setItem('access_token', access_token);
        
        return access_token;
      } catch (error) {
        console.error('Ошибка обновления токена:', error);
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        throw error;
      }
    },
  
    // Верификация телефона
    verifyPhone: async (phoneNumber, verificationCode) => {
      try {
        const response = await api.post('/auth/verify-phone', {
          phone_number: phoneNumber,
          verification_code: verificationCode
        });
        return response.data;
      } catch (error) {
        console.error('Ошибка верификации телефона:', error);
        throw error;
      }
    },
  
    // Отправить код верификации
    sendVerificationCode: async (phoneNumber) => {
      try {
        const response = await api.post('/auth/send-verification', {
          phone_number: phoneNumber
        });
        return response.data;
      } catch (error) {
        console.error('Ошибка отправки кода:', error);
        throw error;
      }
    }
  };
  