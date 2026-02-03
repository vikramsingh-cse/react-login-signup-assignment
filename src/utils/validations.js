// utils/validations.js

// Email validation using regex
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Password validation (minimum 6 characters)
export const isValidPassword = (password) => {
  return password.length >= 6;
};

// Name validation
export const isValidName = (name) => {
  return name.trim().length >= 2;
};