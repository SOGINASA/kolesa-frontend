import { useState, useEffect, useCallback } from 'react';

export const useInfiniteScroll = (fetchMore, hasNextPage = true) => {
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isFetching) return;
    
    const fetchMoreData = async () => {
      if (hasNextPage) {
        await fetchMore();
      }
      setIsFetching(false);
    };

    fetchMoreData();
  }, [isFetching, fetchMore, hasNextPage]);

  const handleScroll = () => {
    if (window.innerHeight + document.documentElement.scrollTop !== document.documentElement.offsetHeight || isFetching) {
      return;
    }
    setIsFetching(true);
  };

  return [isFetching, setIsFetching];
};