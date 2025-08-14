import { useState, useCallback } from 'react';
import { useDebounce } from './useDebounce';

export const useSearch = (searchFunction, initialFilters = {}, debounceDelay = 500) => {
  const [filters, setFilters] = useState(initialFilters);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    totalItems: 0
  });

  const debouncedFilters = useDebounce(filters, debounceDelay);

  const search = useCallback(async (searchFilters = debouncedFilters) => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await searchFunction(searchFilters);
      
      setResults(result.items || result.listings || result);
      setPagination({
        page: result.page || 1,
        totalPages: result.total_pages || 1,
        totalItems: result.total || 0
      });
      
      return result;
    } catch (err) {
      const errorMessage = handleApiError(err);
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [searchFunction, debouncedFilters]);

  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters,
      page: 1 // Сбрасываем страницу при изменении фильтров
    }));
  }, []);

  const updateFilter = useCallback((key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 1
    }));
  }, []);

  const changePage = useCallback((page) => {
    setFilters(prev => ({ ...prev, page }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
    setResults([]);
    setError(null);
  }, [initialFilters]);

  return {
    filters,
    results,
    loading,
    error,
    pagination,
    search,
    updateFilters,
    updateFilter,
    changePage,
    resetFilters
  };
};