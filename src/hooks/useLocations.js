import { useState, useEffect, useCallback } from 'react';
import { locationsService } from '../services/locations';

export const useLocations = () => {
  const [countries, setCountries] = useState([]);
  const [regions, setRegions] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);

  // Загрузка стран при инициализации
  useEffect(() => {
    const loadCountries = async () => {
      try {
        setLoading(true);
        const countriesData = await locationsService.getCountries();
        setCountries(countriesData);
      } catch (error) {
        console.error('Ошибка загрузки стран:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCountries();
  }, []);

  // Загрузка регионов по стране
  const loadRegions = useCallback(async (countryId) => {
    if (!countryId) {
      setRegions([]);
      setCities([]);
      return;
    }

    try {
      setLoading(true);
      const regionsData = await locationsService.getRegionsByCountry(countryId);
      setRegions(regionsData);
      setCities([]); // Сбрасываем города
    } catch (error) {
      console.error('Ошибка загрузки регионов:', error);
      setRegions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Загрузка городов по региону
  const loadCities = useCallback(async (regionId) => {
    if (!regionId) {
      setCities([]);
      return;
    }

    try {
      setLoading(true);
      const citiesData = await locationsService.getCitiesByRegion(regionId);
      setCities(citiesData);
    } catch (error) {
      console.error('Ошибка загрузки городов:', error);
      setCities([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Поиск городов
  const searchCities = useCallback(async (query) => {
    if (!query || query.length < 2) {
      return [];
    }

    try {
      const searchResults = await locationsService.searchCities(query);
      return searchResults;
    } catch (error) {
      console.error('Ошибка поиска городов:', error);
      return [];
    }
  }, []);

  return {
    countries,
    regions,
    cities,
    loading,
    loadRegions,
    loadCities,
    searchCities
  };
};
