// utils/formatters.js - Форматирование данных
export const formatters = {
    // Форматирование цены
    formatPrice: (price, currency = '₸') => {
      if (!price && price !== 0) return 'Цена не указана';
      return new Intl.NumberFormat('ru-KZ').format(price) + ' ' + currency;
    },
  
    // Форматирование пробега
    formatMileage: (mileage) => {
      if (!mileage && mileage !== 0) return 'Не указан';
      return new Intl.NumberFormat('ru-KZ').format(mileage) + ' км';
    },
  
    // Форматирование даты
    formatDate: (date) => {
      if (!date) return '';
      return new Intl.DateTimeFormat('ru-KZ', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }).format(new Date(date));
    },
  
    // Форматирование относительной даты
    formatRelativeDate: (date) => {
      if (!date) return '';
      
      const now = new Date();
      const targetDate = new Date(date);
      const diffInMs = now - targetDate;
      const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
      
      if (diffInDays === 0) return 'Сегодня';
      if (diffInDays === 1) return 'Вчера';
      if (diffInDays < 7) return `${diffInDays} дней назад`;
      if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} недель назад`;
      
      return formatters.formatDate(date);
    },
  
    // Форматирование номера телефона
    formatPhoneNumber: (phone) => {
      if (!phone) return '';
      
      // Удаляем все кроме цифр
      const cleaned = phone.replace(/\D/g, '');
      
      // Форматируем в казахстанский формат
      if (cleaned.startsWith('7') && cleaned.length === 11) {
        return `+7 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7, 9)}-${cleaned.slice(9)}`;
      }
      
      return phone;
    }
  };