// utils/errorHandler.js - Обработчик ошибок
export const handleApiError = (error) => {
    if (error.response) {
      // Сервер вернул ошибку
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          return data.message || 'Неверные данные запроса';
        case 401:
          return 'Необходима авторизация';
        case 403:
          return 'Недостаточно прав доступа';
        case 404:
          return 'Данные не найдены';
        case 422:
          return data.errors ? 
            Object.values(data.errors).flat().join(', ') : 
            'Ошибка валидации данных';
        case 429:
          return 'Слишком много запросов. Попробуйте позже';
        case 500:
          return 'Внутренняя ошибка сервера';
        default:
          return data.message || 'Неизвестная ошибка сервера';
      }
    } else if (error.request) {
      // Нет ответа от сервера
      return 'Нет соединения с сервером';
    } else {
      // Ошибка настройки запроса
      return error.message || 'Ошибка при выполнении запроса';
    }
  };