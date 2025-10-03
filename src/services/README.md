# API Services Documentation

## Overview
This directory contains all the API service implementations for the Alora Home Services application. The services are organized to provide a clean separation of concerns and reusable components for making API calls.

## File Structure
```
services/
├── api.ts          # Generic API service with authentication handling
├── authService.ts   # Authentication-specific API service
└── README.md       # This documentation file
```

## API Service (`api.ts`)

The `api.ts` file provides a generic API service that handles:
- Base URL configuration
- Authentication token management
- Request/response handling
- Error handling
- Common HTTP methods (GET, POST, PUT, DELETE)

### Usage Examples

```typescript
// Import the API service
import { ApiService } from './services/api';

// Make a GET request
const userData = await ApiService.get('/user/profile');

// Make a POST request
const newService = await ApiService.post('/services', {
  name: 'Plumbing Service',
  description: 'Professional plumbing services'
});

// Make a PUT request
const updatedProfile = await ApiService.put('/user/profile', {
  name: 'John Doe',
  phone: '+1234567890'
});

// Make a DELETE request
await ApiService.delete('/services/123');
```

## Authentication Service (`authService.ts`)

The `authService.ts` file provides authentication-specific API calls that match the backend API documentation:
- User registration
- User login (with email, username, or phone)
- User logout
- User profile management
- Password management

### Usage Examples

```typescript
// Import the Auth service
import { AuthService } from './services/authService';

// Register a new user
const registerResponse = await AuthService.signUp(
  'John Doe', 
  'johndoe', 
  'user@example.com', 
  '+1234567890', 
  'password123', 
  'user'
);

// Sign in (identifier can be email, username, or phone)
const signInResponse = await AuthService.signIn('user@example.com', 'password123');

// Sign out
await AuthService.signOut();

// Get user profile
const profile = await AuthService.getProfile();

// Update user profile
const updatedProfile = await AuthService.updateProfile({
  fullName: 'John Smith',
  phone: '+1987654321'
});
```

## Backend API Endpoints

Based on the BACKEND_API_DOCUMENTATION.md, the backend provides these authentication endpoints:

| Method | Endpoint | Access | Description | Request Body | Response |
|--------|----------|--------|-------------|--------------|----------|
| POST | `/auth/register` | Public | User registration | `{fullName, username, email, phone, password, role}` | `{msg: "User registered successfully"}` |
| POST | `/auth/login` | Public | User login | `{identifier, password}` | `{msg: "Login successful", user: {...}}` |
| POST | `/auth/logout` | Public | User logout | - | `{msg: "Logged out successfully"}` |
| POST | `/auth/refresh` | Cookie | Refresh access token | - | `{msg: "Access token refreshed"}` |
| GET | `/auth/me` | Authenticated | Get current user | - | `{user: {...}}` |

## Identifier Validation

The login system supports three types of identifiers:
1. **Email** - Standard email format (e.g., user@example.com)
2. **Username** - Alphanumeric with underscores, 3-20 characters (e.g., johndoe)
3. **Phone** - Numeric with optional +, -, (), and spaces (e.g., +1234567890)

The system automatically detects the identifier type and sends it to the backend API.

## Configuration

The API base URL is configured at the top of the `api.ts` file:

```typescript
const API_BASE_URL = 'https://api.alora-services.com'; // Replace with your actual API URL
```

Make sure to update this URL to match your actual backend API endpoint.

## Authentication Handling

The API service automatically handles authentication by:
1. Retrieving the authentication token from AsyncStorage
2. Adding the token to the Authorization header for all requests
3. Handling token expiration and authentication errors
4. Automatically storing tokens from login/refresh responses

## Error Handling

All API services properly handle errors and throw meaningful error messages that can be caught and displayed to the user.

## Adding New Endpoints

To add new API endpoints:
1. Add the endpoint method to the `ApiService` object in `api.ts`
2. Or create a specific service file for related endpoints (like `authService.ts`)

Example of adding a new endpoint:
```typescript
// In api.ts
export const ApiService = {
  // ... existing methods ...
  
  // New custom endpoint
  getServicesByCategory: (category: string) => 
    apiRequest(`/services?category=${category}`),
};
```