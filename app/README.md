# Project Structure

This document outlines the folder structure and organization of the Alora Home Services application.

## Directory Structure

```
app/
├── _layout.tsx                 # Root layout component
├── index.tsx                   # Main screen
├── README.md                   # This file
│
├── auth/                       # Authentication screens
│   ├── _layout.tsx            # Auth layout component
│   ├── signin.tsx             # Sign in screen
│   └── signup.tsx             # Sign up screen
│
└── components/                 # Reusable UI components
    └── ProtectedRoute.tsx     # Route protection component
```

## Folder Descriptions

### `auth/`
Contains all authentication-related screens:
- Sign in screen
- Sign up screen
- Auth layout component

### `components/`
Reusable UI components used throughout the application:
- ProtectedRoute for route protection based on authentication status

## Core Logic

The core application logic has been moved to the `src/` directory to avoid Expo Router warnings and to better organize the codebase. The `src/` directory contains:

- `constants/` - Application constants
- `hooks/` - Custom React hooks
- `services/` - Business logic and API services
- `types/` - TypeScript type definitions
- `utils/` - Utility functions

## Import Examples

```typescript
// Importing hooks from src directory
import { useAuth } from '../../src/hooks';

// Importing types from src directory
import { User } from '../../src/types';

// Importing services from src directory
import { ApiService } from '../../src/services';

// Importing constants from src directory
import { API_BASE_URL } from '../../src/constants';

// Importing utilities from src directory
import { validateEmail } from '../../src/utils';
```
