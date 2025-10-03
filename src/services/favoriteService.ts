import { Favorite } from '../types';
import { ApiService } from './api';

export const FavoriteService = {
  // Get all favorites for the current user
  getFavorites: async (): Promise<Favorite[]> => {
    try {
      const response = await ApiService.getFavorites();
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Add a professional to favorites
  addToFavorites: async (professionalId: string): Promise<Favorite> => {
    try {
      const response = await ApiService.addToFavorites(professionalId);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Remove a professional from favorites
  removeFromFavorites: async (professionalId: string): Promise<void> => {
    try {
      await ApiService.removeFromFavorites(professionalId);
    } catch (error) {
      throw error;
    }
  },

  // Check if a professional is in favorites
  isFavorite: async (professionalId: string): Promise<boolean> => {
    try {
      const response = await ApiService.isFavorite(professionalId);
      return response.isFavorited;
    } catch (error) {
      throw error;
    }
  },
};