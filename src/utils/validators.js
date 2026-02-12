// src/utils/validators.js

// Required field validation
export const required = (value) => {
  if (!value || value.toString().trim() === '') {
    return 'Ce champ est obligatoire';
  }
  return null;
};

// Email validation
export const email = (value) => {
  if (!value) return null;
  
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(value)) {
    return 'Veuillez saisir une adresse email valide';
  }
  return null;
};

// Phone validation (French format)
export const phone = (value) => {
  if (!value) return null;
  
  const re = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
  if (!re.test(value.replace(/\s/g, ''))) {
    return 'Veuillez saisir un numéro de téléphone valide';
  }
  return null;
};

// Password validation
export const password = (value) => {
  if (!value) return null;
  
  if (value.length < 8) {
    return 'Le mot de passe doit contenir au moins 8 caractères';
  }
  
  if (!/[A-Z]/.test(value)) {
    return 'Le mot de passe doit contenir au moins une majuscule';
  }
  
  if (!/[0-9]/.test(value)) {
    return 'Le mot de passe doit contenir au moins un chiffre';
  }
  
  if (!/[!@#$%^&*]/.test(value)) {
    return 'Le mot de passe doit contenir au moins un caractère spécial';
  }
  
  return null;
};

// Confirm password validation
export const confirmPassword = (value, password) => {
  if (value !== password) {
    return 'Les mots de passe ne correspondent pas';
  }
  return null;
};

// Numeric validation
export const numeric = (value) => {
  if (!value) return null;
  
  if (isNaN(value)) {
    return 'Veuillez saisir un nombre valide';
  }
  return null;
};

// Min value validation
export const minValue = (value, min) => {
  if (parseFloat(value) < min) {
    return `La valeur doit être au moins ${min}`;
  }
  return null;
};

// Max value validation
export const maxValue = (value, max) => {
  if (parseFloat(value) > max) {
    return `La valeur ne doit pas dépasser ${max}`;
  }
  return null;
};

// Min length validation
export const minLength = (value, min) => {
  if (value.length < min) {
    return `Ce champ doit contenir au moins ${min} caractères`;
  }
  return null;
};

// Max length validation
export const maxLength = (value, max) => {
  if (value.length > max) {
    return `Ce champ ne doit pas dépasser ${max} caractères`;
  }
  return null;
};

// Credit card validation (Luhn algorithm)
export const creditCard = (value) => {
  if (!value) return null;
  
  const cleaned = value.replace(/\s/g, '');
  
  // Check if it's all digits
  if (!/^\d+$/.test(cleaned)) {
    return 'Numéro de carte invalide';
  }
  
  // Luhn algorithm
  let sum = 0;
  let isEven = false;
  
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned.charAt(i), 10);
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  if (sum % 10 !== 0) {
    return 'Numéro de carte invalide';
  }
  
  return null;
};

// CVV validation
export const cvv = (value) => {
  if (!value) return null;
  
  if (!/^\d{3,4}$/.test(value)) {
    return 'Code de sécurité invalide';
  }
  
  return null;
};

// Expiry date validation
export const expiryDate = (value) => {
  if (!value) return null;
  
  const match = value.match(/^(\d{2})\/(\d{2})$/);
  if (!match) {
    return 'Format invalide (MM/AA)';
  }
  
  const month = parseInt(match[1], 10);
  const year = parseInt(match[2], 10) + 2000;
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  
  if (month < 1 || month > 12) {
    return 'Mois invalide';
  }
  
  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return 'La carte est expirée';
  }
  
  return null;
};

// Postal code validation (French format)
export const postalCode = (value) => {
  if (!value) return null;
  
  const re = /^[0-9]{5}$/;
  if (!re.test(value)) {
    return 'Code postal invalide';
  }
  
  return null;
};

// URL validation
export const url = (value) => {
  if (!value) return null;
  
  try {
    new URL(value);
    return null;
  } catch {
    return 'URL invalide';
  }
};

// Combine multiple validators
export const validate = (value, validators) => {
  for (const validator of validators) {
    const error = validator(value);
    if (error) return error;
  }
  return null;
};