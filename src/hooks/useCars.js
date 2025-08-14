import { useState, useEffect, useCallback } from 'react';
import { carsService } from '../services/cars';

export const useCars = () => {
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const [generations, setGenerations] = useState([]);
  const [bodyTypes, setBodyTypes] = useState([]);
  const [engineTypes, setEngineTypes] = useState([]);
  const [loading, setLoading] = useState(false);

  // Загрузка марок при инициализации
  useEffect(() => {
    const loadBrands = async () => {
      try {
        setLoading(true);
        const brandsData = await carsService.getBrands();
        setBrands(brandsData);
      } catch (error) {
        console.error('Ошибка загрузки марок:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBrands();
  }, []);

  // Загрузка моделей по марке
  const loadModels = useCallback(async (brandId) => {
    if (!brandId) {
      setModels([]);
      setGenerations([]);
      return;
    }

    try {
      setLoading(true);
      const modelsData = await carsService.getModelsByBrand(brandId);
      setModels(modelsData);
      setGenerations([]); // Сбрасываем поколения
    } catch (error) {
      console.error('Ошибка загрузки моделей:', error);
      setModels([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Загрузка поколений по модели
  const loadGenerations = useCallback(async (modelId) => {
    if (!modelId) {
      setGenerations([]);
      return;
    }

    try {
      setLoading(true);
      const generationsData = await carsService.getGenerationsByModel(modelId);
      setGenerations(generationsData);
    } catch (error) {
      console.error('Ошибка загрузки поколений:', error);
      setGenerations([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Загрузка типов кузова
  const loadBodyTypes = useCallback(async () => {
    try {
      const bodyTypesData = await carsService.getBodyTypes();
      setBodyTypes(bodyTypesData);
    } catch (error) {
      console.error('Ошибка загрузки типов кузова:', error);
    }
  }, []);

  // Загрузка типов двигателей
  const loadEngineTypes = useCallback(async () => {
    try {
      const engineTypesData = await carsService.getEngineTypes();
      setEngineTypes(engineTypesData);
    } catch (error) {
      console.error('Ошибка загрузки типов двигателей:', error);
    }
  }, []);

  return {
    brands,
    models,
    generations,
    bodyTypes,
    engineTypes,
    loading,
    loadModels,
    loadGenerations,
    loadBodyTypes,
    loadEngineTypes
  };
};