import { useState, useCallback } from 'react';
import { listingsService } from '../services/listings';
import { useDebounce } from './useDebounce';
import { handleApiError } from '../utils/errorHandler';

export const useListings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 20
  });

  const searchListings = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await listingsService.search(filters);
      
      setListings(result.listings || []);
      setPagination({
        page: result.page || 1,
        totalPages: result.total_pages || 1,
        totalItems: result.total || 0,
        itemsPerPage: result.per_page || 20
      });
      
      return result;
    } catch (err) {
      const errorMessage = handleApiError(err);
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getFeaturedListings = useCallback(async (limit = 6) => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await listingsService.getFeatured(limit);
      setListings(result);
      
      return result;
    } catch (err) {
      const errorMessage = handleApiError(err);
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleFavorite = useCallback(async (listingId, isFavorite) => {
    try {
      await listingsService.toggleFavorite(listingId, isFavorite);
      
      // Обновляем локальное состояние
      setListings(prev => 
        prev.map(listing => 
          listing.id === listingId 
            ? { ...listing, is_favorite: isFavorite }
            : listing
        )
      );
    } catch (err) {
      const errorMessage = handleApiError(err);
      setError(errorMessage);
      throw err;
    }
  }, []);

  return {
    listings,
    loading,
    error,
    pagination,
    searchListings,
    getFeaturedListings,
    toggleFavorite
  };
};