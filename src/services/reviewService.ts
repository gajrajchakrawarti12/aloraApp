import { Review } from '../types';
import { ApiService } from './api';

export const ReviewService = {
  // Get all reviews (optionally filtered by professional)
  getReviews: async (professionalId?: string): Promise<Review[]> => {
    try {
      const response = await ApiService.getReviews(professionalId);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Get a specific review by ID
  getReviewById: async (id: string): Promise<Review> => {
    try {
      const response = await ApiService.getReviewById(id);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Create a new review
  createReview: async (data: any): Promise<Review> => {
    try {
      const response = await ApiService.createReview(data);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Update an existing review
  updateReview: async (id: string, data: any): Promise<Review> => {
    try {
      const response = await ApiService.updateReview(id, data);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Delete a review
  deleteReview: async (id: string): Promise<void> => {
    try {
      await ApiService.deleteReview(id);
    } catch (error) {
      throw error;
    }
  },
};