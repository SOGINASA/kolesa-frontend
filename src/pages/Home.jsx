import React, { useState, useEffect } from 'react';
import { ChevronDownIcon, MagnifyingGlassIcon, MapPinIcon, HeartIcon, EyeIcon, PhoneIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

// Импорты хуков и сервисов
import { useListings } from '../hooks/useListings';
import { useCars } from '../hooks/useCars';
import { useLocations } from '../hooks/useLocations';
import { useAuth } from '../hooks/useAuth';
import { useNotifications } from '../hooks/useNotifications';
import { listingsService } from '../services/listings';
import { formatters } from '../utils/formatters';

// Компонент карточки объявления
const ListingCard = ({ listing, onFavoriteToggle }) => {
  const [isFavorite, setIsFavorite] = useState(listing.is_favorite || false);
  const { isAuthenticated } = useAuth();
  const { showError, showSuccess } = useNotifications();

  const handleFavoriteClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      showError('Войдите в аккаунт для добавления в избранное');
      return;
    }

    const newFavoriteState = !isFavorite;
    
    // Оптимистичное обновление UI
    setIsFavorite(newFavoriteState);
    
    try {
      await onFavoriteToggle(listing.id, newFavoriteState);
      showSuccess(newFavoriteState ? 'Добавлено в избранное' : 'Удалено из избранного');
    } catch (error) {
      // Откатываем изменения при ошибке
      setIsFavorite(!newFavoriteState);
      showError('Ошибка при работе с избранным');
    }
  };

  const handleCardClick = () => {
    // Увеличиваем счетчик просмотров
    listingsService.incrementView(listing.id).catch(console.error);
    // Переход на страницу объявления
    window.location.href = `/listing/${listing.id}`;
  };

  return (
    <div 
      className="bg-zinc-900 border-2 border-yellow-400 hover:border-red-500 transition-all duration-300 transform hover:scale-105 cursor-pointer group"
      onClick={handleCardClick}
    >
      <div className="relative">
        <img 
          src={listing.main_image_url || `/api/placeholder/300/200?text=${encodeURIComponent(listing.title.slice(0, 20))}`} 
          alt={listing.title}
          className="w-full h-48 object-cover"
          loading="lazy"
          onError={(e) => {
            e.target.src = '/api/placeholder/300/200?text=No+Image';
          }}
        />
        
        {/* Кнопка избранного */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-black/80 transition-colors z-10"
          type="button"
        >
          {isFavorite ? (
            <HeartSolidIcon className="w-5 h-5 text-red-500" />
          ) : (
            <HeartIcon className="w-5 h-5 text-white" />
          )}
        </button>

        {/* VIP бейдж */}
        {listing.is_featured && (
          <div className="absolute top-3 left-3 bg-yellow-400 text-black px-3 py-1 font-black text-sm transform -rotate-3">
            VIP
          </div>
        )}

        {/* Срочно бейдж */}
        {listing.is_urgent && (
          <div className="absolute top-12 left-3 bg-red-500 text-white px-3 py-1 font-black text-sm">
            СРОЧНО!
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-white font-bold text-lg mb-2 group-hover:text-yellow-400 transition-colors line-clamp-2">
          {listing.title}
        </h3>
        
        <div className="text-yellow-400 font-black text-2xl mb-3">
          {formatters.formatPrice(listing.price, listing.currency_code)}
        </div>
        
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="bg-gray-800 text-white px-3 py-1 text-sm font-bold border border-gray-600">
            {listing.year}
          </span>
          <span className="bg-gray-800 text-white px-3 py-1 text-sm font-bold border border-gray-600">
            {formatters.formatMileage(listing.mileage)}
          </span>
          {listing.condition && (
            <span className="bg-gray-800 text-white px-3 py-1 text-sm font-bold border border-gray-600">
              {listing.condition}
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between text-gray-400 text-sm">
          <div className="flex items-center space-x-1">
            <MapPinIcon className="w-4 h-4" />
            <span>{listing.city_name || 'Не указан'}</span>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              <EyeIcon className="w-4 h-4" />
              <span>{formatters.formatNumber(listing.view_count || 0)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Компонент поисковой формы
const SearchForm = ({ onSearch }) => {
  const [searchData, setSearchData] = useState({
    query: '',
    brand_id: '',
    model_id: '',
    city_id: '',
    price_from: '',
    price_to: ''
  });

  const { brands, models, loadModels } = useCars();
  const { cities } = useLocations();

  // Загрузка моделей при выборе бренда
  useEffect(() => {
    if (searchData.brand_id) {
      loadModels(searchData.brand_id);
    }
  }, [searchData.brand_id, loadModels]);

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({
      ...prev,
      [field]: value,
      ...(field === 'brand_id' ? { model_id: '' } : {})
    }));
  };

  const handleSearchClick = () => {
    // Фильтруем пустые значения
    const filteredData = Object.fromEntries(
      Object.entries(searchData).filter(([_, value]) => value !== '')
    );
    onSearch(filteredData);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearchClick();
    }
  };{ id: 1, name: 'Алматы' },
      { id: 2, name: 'Астана' },
      { id: 3, name: 'Шымкент' },
      { id: 4, name: 'Караганда' }
    ]);
  }, []);

  // Загрузка моделей при выборе бренда
  useEffect(() => {
    if (searchData.brand_id) {
      // Симуляция загрузки моделей
      const mockModels = {
        1: [{ id: 1, name: 'Camry' }, { id: 2, name: 'Corolla' }, { id: 3, name: 'Land Cruiser' }],
        2: [{ id: 4, name: 'X5' }, { id: 5, name: '3 Series' }, { id: 6, name: 'X3' }],
        3: [{ id: 7, name: 'E-Class' }, { id: 8, name: 'C-Class' }, { id: 9, name: 'GLE' }]
      };
      setModels(mockModels[searchData.brand_id] || []);
    } else {
      setModels([]);
    }
  }, [searchData.brand_id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchData);
  };

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({
      ...prev,
      [field]: value,
      ...(field === 'brand_id' ? { model_id: '' } : {})
    }));
  };

  const handleSearchClick = () => {
    onSearch(searchData);
  };

  return (
    <div className="bg-black border-4 border-yellow-400 p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Поисковый запрос */}
        <div className="xl:col-span-2">
          <input
            type="text"
            placeholder="Поиск автомобиля..."
            value={searchData.query}
            onChange={(e) => handleInputChange('query', e.target.value)}
            className="w-full p-3 bg-zinc-900 border-2 border-gray-600 text-white placeholder-gray-400 focus:border-yellow-400 focus:outline-none font-bold"
          />
        </div>

        {/* Марка */}
        <div className="relative">
          <select
            value={searchData.brand_id}
            onChange={(e) => handleInputChange('brand_id', e.target.value)}
            className="w-full p-3 bg-zinc-900 border-2 border-gray-600 text-white focus:border-yellow-400 focus:outline-none font-bold appearance-none"
          >
            <option value="">Марка</option>
            {brands.map(brand => (
              <option key={brand.id} value={brand.id}>{brand.name}</option>
            ))}
          </select>
          <ChevronDownIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
        </div>

        {/* Модель */}
        <div className="relative">
          <select
            value={searchData.model_id}
            onChange={(e) => handleInputChange('model_id', e.target.value)}
            disabled={!searchData.brand_id}
            className="w-full p-3 bg-zinc-900 border-2 border-gray-600 text-white focus:border-yellow-400 focus:outline-none font-bold appearance-none disabled:opacity-50"
          >
            <option value="">Модель</option>
            {models.map(model => (
              <option key={model.id} value={model.id}>{model.name}</option>
            ))}
          </select>
          <ChevronDownIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
        </div>

        {/* Город */}
        <div className="relative">
          <select
            value={searchData.city_id}
            onChange={(e) => handleInputChange('city_id', e.target.value)}
            className="w-full p-3 bg-zinc-900 border-2 border-gray-600 text-white focus:border-yellow-400 focus:outline-none font-bold appearance-none"
          >
            <option value="">Город</option>
            {cities.map(city => (
              <option key={city.id} value={city.id}>{city.name}</option>
            ))}
          </select>
          <ChevronDownIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
        </div>

        {/* Кнопка поиска */}
        <button
          onClick={handleSearchClick}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-black p-3 transition-colors duration-200 border-2 border-yellow-400 hover:border-yellow-500 transform hover:scale-105"
        >
          <div className="flex items-center justify-center space-x-2">
            <MagnifyingGlassIcon className="w-5 h-5" />
            <span>НАЙТИ</span>
          </div>
        </button>
      </div>

      {/* Дополнительные фильтры цены */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="number"
          placeholder="Цена от"
          value={searchData.price_from}
          onChange={(e) => handleInputChange('price_from', e.target.value)}
          className="p-3 bg-zinc-900 border-2 border-gray-600 text-white placeholder-gray-400 focus:border-yellow-400 focus:outline-none font-bold"
        />
        <input
          type="number"
          placeholder="Цена до"
          value={searchData.price_to}
          onChange={(e) => handleInputChange('price_to', e.target.value)}
          className="p-3 bg-zinc-900 border-2 border-gray-600 text-white placeholder-gray-400 focus:border-yellow-400 focus:outline-none font-bold"
        />
      </div>
    </div>
  );
};

// Главный компонент
const HomePage = () => {
  const [stats, setStats] = useState({
    total_listings: 0,
    total_users: 0,
    total_views: 0
  });

  const { isAuthenticated, user } = useAuth();
  const { showSuccess, showError } = useNotifications();
  const { listings, loading, error, getFeaturedListings, toggleFavorite } = useListings();

  // Загрузка данных при монтировании компонента
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Загружаем рекомендуемые объявления
        await getFeaturedListings(6);
        
        // Загружаем статистику
        const statsData = await listingsService.getStats();
        setStats(statsData);
      } catch (error) {
        console.error('Ошибка загрузки данных:', error);
        showError('Ошибка загрузки данных');
      }
    };

    fetchData();
  }, [getFeaturedListings, showError]);

  const handleSearch = (searchData) => {
    console.log('Поиск:', searchData);
    // Редирект на страницу поиска с параметрами
    const params = new URLSearchParams(searchData);
    window.location.href = `/search?${params.toString()}`;
  };

  const handleFavoriteToggle = async (listingId, isFavorite) => {
    if (!isAuthenticated) {
      showError('Войдите в аккаунт для добавления в избранное');
      return;
    }

    try {
      await toggleFavorite(listingId, isFavorite);
    } catch (error) {
      throw error; // Перебрасываем ошибку для обработки в компоненте карточки
    }
  };

  const handleAuthClick = () => {
    window.location.href = '/auth';
  };

  const handleCreateListingClick = () => {
    if (!isAuthenticated) {
      showError('Войдите в аккаунт для подачи объявления');
      return;
    }
    window.location.href = '/create-listing';
  };

  if (loading && listings.length === 0) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-yellow-400 text-2xl font-black animate-pulse">ЗАГРУЗКА...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Хедер */}
      <header className="bg-zinc-900 border-b-4 border-yellow-400">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-3xl font-black text-yellow-400">KOLESA.KZ</h1>
              <nav className="hidden md:flex space-x-6">
                <a href="#" className="text-white hover:text-yellow-400 font-bold transition-colors">АВТОМОБИЛИ</a>
                <a href="#" className="text-white hover:text-yellow-400 font-bold transition-colors">ЗАПЧАСТИ</a>
                <a href="#" className="text-white hover:text-yellow-400 font-bold transition-colors">СЕРВИСЫ</a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleAuthClick}
                className="bg-yellow-400 text-black px-4 py-2 font-black hover:bg-yellow-500 transition-colors"
              >
                {isAuthenticated ? `ПРИВЕТ, ${user?.first_name || 'ПОЛЬЗОВАТЕЛЬ'}` : 'ВХОД'}
              </button>
              <button 
                onClick={handleCreateListingClick}
                className="border-2 border-yellow-400 text-yellow-400 px-4 py-2 font-black hover:bg-yellow-400 hover:text-black transition-colors"
              >
                ПОДАТЬ ОБЪЯВЛЕНИЕ
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero секция */}
      <section className="bg-gradient-to-r from-zinc-900 to-black py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
              НАЙДИ СВОЙ <span className="text-yellow-400">АВТОМОБИЛЬ</span>
            </h2>
            <p className="text-xl text-gray-300 font-bold">
              Крупнейшая площадка автомобилей в Казахстане
            </p>
          </div>
          
          <SearchForm onSearch={handleSearch} />
        </div>
      </section>

      {/* Статистика */}
      <section className="bg-yellow-400 text-black py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-black">{formatters.formatNumber(stats.total_listings)}</div>
              <div className="text-lg font-bold">ОБЪЯВЛЕНИЙ</div>
            </div>
            <div>
              <div className="text-4xl font-black">{formatters.formatNumber(stats.total_users)}</div>
              <div className="text-lg font-bold">ПОЛЬЗОВАТЕЛЕЙ</div>
            </div>
            <div>
              <div className="text-4xl font-black">{formatters.formatNumber(stats.total_views)}</div>
              <div className="text-lg font-bold">ПРОСМОТРОВ</div>
            </div>
          </div>
        </div>
      </section>

      {/* Рекомендуемые объявления */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-4xl font-black text-center mb-8">
            <span className="text-yellow-400">ТОПОВЫЕ</span> ОБЪЯВЛЕНИЯ
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.length > 0 ? (
              listings.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  onFavoriteToggle={handleFavoriteToggle}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <div className="text-gray-400 text-xl">
                  {error ? 'Ошибка загрузки объявлений' : 'Нет доступных объявлений'}
                </div>
              </div>
            )}
          </div>

          <div className="text-center mt-8">
            <button className="bg-yellow-400 text-black px-8 py-3 font-black text-lg hover:bg-yellow-500 transition-colors transform hover:scale-105">
              СМОТРЕТЬ ВСЕ ОБЪЯВЛЕНИЯ
            </button>
          </div>
        </div>
      </section>

      {/* Футер */}
      <footer className="bg-zinc-900 border-t-4 border-yellow-400 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-yellow-400 font-black text-lg mb-4">KOLESA.KZ</h4>
              <p className="text-gray-400">
                Лучшая площадка для покупки и продажи автомобилей в Казахстане
              </p>
            </div>
            <div>
              <h5 className="text-white font-bold mb-4">ПОКУПАТЕЛЯМ</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-400">Поиск автомобилей</a></li>
                <li><a href="#" className="hover:text-yellow-400">Проверка VIN</a></li>
                <li><a href="#" className="hover:text-yellow-400">Советы покупателям</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-bold mb-4">ПРОДАВЦАМ</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-400">Подать объявление</a></li>
                <li><a href="#" className="hover:text-yellow-400">Тарифы размещения</a></li>
                <li><a href="#" className="hover:text-yellow-400">Советы продавцам</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-bold mb-4">КОНТАКТЫ</h5>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center space-x-2">
                  <PhoneIcon className="w-4 h-4" />
                  <span>+7 (727) 123-45-67</span>
                </div>
                <p>support@kolesa.kz</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400">
            <p>&copy; 2024 KOLESA.KZ. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;