import { useContext } from 'react';
import { CarContext } from '../context/CarContext';

export function useRecommendations() {
  return useContext(CarContext);
}