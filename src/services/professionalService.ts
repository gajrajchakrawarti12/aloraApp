import { Professional, Review } from '../types';
import { ApiService } from './api';

export const ProfessionalService = {
  // Get all professionals
  getProfessionals: async (): Promise<Professional[]> => {
    try {
      const response = await ApiService.getProfessionals();
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Get a specific professional by ID
  getProfessionalById: async (id: string): Promise<Professional> => {
    try {
      const response = await ApiService.getProfessionalById(id);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Get reviews for a professional
  getProfessionalReviews: async (professionalId: string): Promise<Review[]> => {
    try {
      const response = await ApiService.getReviews(professionalId);
      return response;
    } catch (error) {
      throw error;
    }
  },
};