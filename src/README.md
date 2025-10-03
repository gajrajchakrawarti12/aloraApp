# Source Code Directory

This directory contains all the core logic and utilities for the Alora Home Services application.

## Directory Structure

```
src/
├── constants/      # Application constants
│   ├── api.ts     # API endpoints and base URLs
│   └── index.ts   # Constants exports
│
├── hooks/          # Custom React hooks
│   ├── AuthContext.tsx  # Authentication context and hook
│   └── index.ts         # Hooks exports
│
├── services/       # Business logic and API services
│   ├── api.ts           # Generic API service
│   ├── authService.ts   # Authentication-specific service
│   ├── README.md        # Service documentation
│   └── index.ts         # Services exports
│
├── types/          # TypeScript type definitions
│   ├── user.ts    # User interface definition
│   └── index.ts   # Types exports
│
└── utils/          # Utility functions
    ├── validation.ts  # Validation functions
    └── index.ts       # Utilities exports
```

## Purpose

This directory structure separates the core application logic from the UI components in the `app/` directory. This organization provides several benefits:

1. **Clear Separation of Concerns**: UI components are in `app/`, while business logic is in `src/`
2. **Better Maintainability**: Related functionality is grouped together
3. **Easier Testing**: Business logic can be tested independently of UI components
4. **Reduced Expo Router Warnings**: Utility files are no longer in the app directory where Expo Router would try to treat them as routes

## Import Examples

```typescript
// Importing hooks
import { useAuth } from '../src/hooks';

// Importing types
import { User } from '../src/types';

// Importing services
import { AuthService } from '../src/services';

// Importing constants
import { API_BASE_URL } from '../src/constants';

// Importing utilities
import { validateEmail } from '../src/utils';
```