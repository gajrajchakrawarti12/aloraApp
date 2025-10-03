export interface User {
  id: string;
  fullName: string;
  username: string;
  email: string;
  phone: string;
  role: string;
  address?: string;
  bio?: string;
  profilePicture?: string;
  isVerified?: boolean;
  createdAt?: string;
  updatedAt?: string;
  // Add other user properties as needed
}

export interface Professional extends User {
  servicesOffered?: string[];
  experience?: number;
  rating?: number;
  reviews?: Review[];
  availability?: Availability[];
}

export interface Review {
  id: string;
  reviewer: string;
  reviewee: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Availability {
  day: string;
  startTime: string;
  endTime: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  category: string;
  icon?: string;
  color?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Booking {
  id: string;
  userId: string;
  professionalId: string;
  service: Service;
  date: string;
  time: string;
  address: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'rejected';
  rating?: number;
  review?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
}

export interface Favorite {
  id: string;
  userId: string;
  professionalId: string;
  createdAt: string;
}