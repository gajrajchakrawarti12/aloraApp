// Helper function to validate identifier type
export const validateIdentifier = (identifier: string) => {
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(identifier)) {
    return 'email';
  }
  
  // Phone validation (simple check for digits and optional + sign)
  const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
  if (phoneRegex.test(identifier)) {
    return 'phone';
  }
  
  // Username (alphanumeric and underscore, 3-20 characters)
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  if (usernameRegex.test(identifier)) {
    return 'username';
  }
  
  return 'unknown';
};

// Email validation
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Phone validation
export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
  return phoneRegex.test(phone);
};

// Username validation
export const validateUsername = (username: string): boolean => {
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
};

// Password validation
export const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};