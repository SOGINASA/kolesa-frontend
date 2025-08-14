// services/locations.js - Географические данные
export const locationsService = {
    // Получить все страны
    getCountries: async () => {
      try {
        const response = await api.get('/locations/countries');
        return response.data;
      } catch (error) {
        console.error('Ошибка получения стран:', error);
        return [];
      }
    },
  
    // Получить регионы по стране
    getRegionsByCountry: async (countryId) => {
      try {
        const response = await api.get(`/locations/countries/${countryId}/regions`);
        return response.data;
      } catch (error) {
        console.error('Ошибка получения регионов:', error);
        return [];
      }
    },
  
    // Получить города по региону
    getCitiesByRegion: async (regionId) => {
      try {
        const response = await api.get(`/locations/regions/${regionId}/cities`);
        return response.data;
      } catch (error) {
        console.error('Ошибка получения городов:', error);
        return [];
      }
    },
  
    // Поиск городов
    searchCities: async (query) => {
      try {
        const response = await api.get('/locations/cities/search', {
          params: { q: query }
        });
        return response.data;
      } catch (error) {
        console.error('Ошибка поиска городов:', error);
        return [];
      }
    }
  };
  