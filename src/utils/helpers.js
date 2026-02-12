// src/utils/helpers.js

/**
 * Formatte un prix avec devise
 * @param {number} price - Prix à formater
 * @param {string} currency - Code devise (par défaut: 'EUR')
 * @returns {string} Prix formaté
 */
export const formatPrice = (price, currency = 'EUR') => {
  const formatter = new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  
  return formatter.format(price);
};

/**
 * Calcule le prix après réduction
 * @param {number} price - Prix original
 * @param {number} discount - Pourcentage de réduction
 * @returns {number} Prix après réduction
 */
export const calculateDiscount = (price, discount) => {
  if (!discount || discount <= 0) return price;
  if (discount >= 100) return 0;
  return Math.round(price * (1 - discount / 100) * 100) / 100;
};

/// Format date
export const formatDate = (date, format = 'DD/MM/YYYY') => {
  const d = new Date(date);
  
  // Vérification de date valide
  if (isNaN(d.getTime())) {
    return 'Date invalide';
  }
  
  const day = d.getDate().toString().padStart(2, '0');
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const year = d.getFullYear();
  const hours = d.getHours().toString().padStart(2, '0');
  const minutes = d.getMinutes().toString().padStart(2, '0');
  
  switch (format) {
    case 'DD/MM/YYYY':
      return `${day}/${month}/${year}`;
    case 'DD/MM/YYYY HH:mm':
      return `${day}/${month}/${year} ${hours}:${minutes}`;
    case 'relative': {
      const now = new Date();
      const diff = now - d;
      
      if (diff < 0) {
        // Date future
        const futureDiff = Math.abs(diff);
        const futureSeconds = Math.floor(futureDiff / 1000);
        const futureMinutes = Math.floor(futureSeconds / 60);
        const futureHours = Math.floor(futureMinutes / 60);
        const futureDays = Math.floor(futureHours / 24);
        
        if (futureDays === 0) return "Aujourd'hui";
        if (futureDays === 1) return 'Demain';
        if (futureDays < 7) return `Dans ${futureDays} jour${futureDays > 1 ? 's' : ''}`;
        return `Le ${day}/${month}/${year}`;
      }
      
      const seconds = Math.floor(diff / 1000);
      const minutesDiff = Math.floor(seconds / 60);
      const hoursDiff = Math.floor(minutesDiff / 60);
      const days = Math.floor(hoursDiff / 24);
      const weeks = Math.floor(days / 7);
      const months = Math.floor(days / 30);
      const years = Math.floor(days / 365);
      
      if (seconds < 60) return "À l'instant";
      if (minutesDiff < 60) return `Il y a ${minutesDiff} minute${minutesDiff > 1 ? 's' : ''}`;
      if (hoursDiff < 24) return `Il y a ${hoursDiff} heure${hoursDiff > 1 ? 's' : ''}`;
      if (days === 0) return "Aujourd'hui";
      if (days === 1) return 'Hier';
      if (days < 7) return `Il y a ${days} jour${days > 1 ? 's' : ''}`;
      if (weeks < 4) return `Il y a ${weeks} semaine${weeks > 1 ? 's' : ''}`;
      if (months < 12) return `Il y a ${months} mois`;
      return `Il y a ${years} an${years > 1 ? 's' : ''}`;
    }
    default:
      return d.toLocaleDateString('fr-FR');
  }
};
/**
 * Génère un ID unique
 * @returns {string} ID unique
 */
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
};

/**
 * Tronque un texte
 * @param {string} text - Texte à tronquer
 * @param {number} maxLength - Longueur maximale
 * @returns {string} Texte tronqué
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

/**
 * Fonction debounce pour limiter les appels fréquents
 * @param {Function} func - Fonction à exécuter
 * @param {number} wait - Délai d'attente en ms
 * @returns {Function} Fonction debounced
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Valide un email
 * @param {string} email - Email à valider
 * @returns {boolean} True si email valide
 */
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

/**
 * Valide un numéro de téléphone français
 * @param {string} phone - Numéro à valider
 * @returns {boolean} True si numéro valide
 */
export const isValidPhone = (phone) => {
  const re = /^(?:(?:\+|00)33|0)[1-9](?:[\s.-]*\d{2}){4}$/;
  return re.test(phone.replace(/\s/g, ''));
};

/**
 * Récupère les initiales d'un nom
 * @param {string} name - Nom complet
 * @returns {string} Initiales (max 2 caractères)
 */
export const getInitials = (name) => {
  if (!name || typeof name !== 'string') return '?';
  
  return name
    .split(/\s+/)
    .filter(word => word.length > 0)
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};

/**
 * Calcule la moyenne des notes
 * @param {Array} reviews - Tableau d'avis
 * @returns {number} Moyenne arrondie au dixième
 */
export const calculateAverageRating = (reviews) => {
  if (!reviews || !Array.isArray(reviews) || reviews.length === 0) return 0;
  
  const validReviews = reviews.filter(review => 
    review && typeof review.rating === 'number' && review.rating >= 0
  );
  
  if (validReviews.length === 0) return 0;
  
  const sum = validReviews.reduce((acc, review) => acc + review.rating, 0);
  return Math.round((sum / validReviews.length) * 10) / 10;
};

/**
 * Formate la taille d'un fichier
 * @param {number} bytes - Taille en bytes
 * @returns {string} Taille formatée
 */
export const formatFileSize = (bytes) => {
  if (typeof bytes !== 'number' || bytes < 0) return '0 Bytes';
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  const size = bytes / Math.pow(k, i);
  return `${parseFloat(size.toFixed(i === 0 ? 0 : 2))} ${sizes[i]}`;
};

/**
 * Convertit un texte en slug
 * @param {string} text - Texte à convertir
 * @returns {string} Slug
 */
export const slugify = (text) => {
  if (!text) return '';
  
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Enlève les accents
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

/**
 * Génère une couleur aléatoire
 * @returns {string} Code couleur hexadécimal
 */
export const getRandomColor = () => {
  const colors = [
    '#DC2626', '#B91C1C', '#EF4444', // Reds
    '#10B981', '#059669', // Greens
    '#3B82F6', '#2563EB', // Blues
    '#8B5CF6', '#7C3AED', // Purples
    '#F59E0B', '#D97706' // Yellows
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

/**
 * Retarde l'exécution
 * @param {number} ms - Millisecondes à attendre
 * @returns {Promise} Promise qui se résout après le délai
 */
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Nouvelles fonctions utiles qui pourraient être ajoutées :

/**
 * Formate un nombre avec séparateurs de milliers
 * @param {number} number - Nombre à formater
 * @param {number} decimals - Nombre de décimales
 * @returns {string} Nombre formaté
 */
export const formatNumber = (number, decimals = 0) => {
  return new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(number);
};

/**
 * Copie du texte dans le presse-papier
 * @param {string} text - Texte à copier
 * @returns {Promise<boolean>} Succès de la copie
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Erreur lors de la copie:', err);
    return false;
  }
};