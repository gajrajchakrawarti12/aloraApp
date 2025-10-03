import { Booking } from '../types';
import { ApiService } from './api';

export const BookingService = {
  // Get all bookings for the current user
  getBookings: async (): Promise<Booking[]> => {
    try {
      const response = await ApiService.getBookings();
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Get a specific booking by ID
  getBookingById: async (id: string): Promise<Booking> => {
    try {
      const response = await ApiService.getBookingById(id);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Create a new booking
  createBooking: async (data: any): Promise<Booking> => {
    try {
      const response = await ApiService.createBooking(data);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Update booking status
  updateBookingStatus: async (id: string, status: string): Promise<Booking> => {
    try {
      const response = await ApiService.updateBookingStatus(id, status);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Rate and review a completed booking
  rateBooking: async (id: string, rating: number, review: string): Promise<Booking> => {
    try {
      const response = await ApiService.rateBooking(id, rating, review);
      return response;
    } catch (error) {
      throw error;
    }
  },
};