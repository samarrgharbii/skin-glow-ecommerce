// Données mockées pour l'e-commerce de soin de la peau
export const mockProducts = [
  {
    id: 1,
    name: "Crème Hydratante Intense",
    description: "Hydratation 24h pour une peau douce et éclatante",
    price: 29.99,
    discount: 15,
    originalPrice: 35.29,
    category: "crème",
    skinType: ["sèche", "normale"],
    ingredients: ["Acide hyaluronique", "Vitamine E", "Beurre de karité"],
    rating: 4.5,
    reviewCount: 128,
    inStock: true,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?w=400",
      "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?w-400"
    ],
    tags: ["bestseller", "nouveau"]
  },
  {
    id: 2,
    name: "Sérum Anti-Âge",
    description: "Répare les rides et ridules, raffermit la peau",
    price: 49.99,
    discount: 20,
    originalPrice: 62.49,
    category: "sérum",
    skinType: ["mature", "toutes"],
    ingredients: ["Rétinol", "Vitamine C", "Collagène"],
    rating: 4.7,
    reviewCount: 89,
    inStock: true,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?w=400",
      "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?w=400"
    ],
    tags: ["bestseller"]
  },
  {
    id: 3,
    name: "Nettoyant Doux Visage",
    description: "Nettoie en profondeur sans agresser la peau",
    price: 19.99,
    discount: 0,
    originalPrice: 19.99,
    category: "nettoyant",
    skinType: ["sensible", "grasse"],
    ingredients: ["Extrait de camomille", "Aloe vera"],
    rating: 4.3,
    reviewCount: 56,
    inStock: true,
    isFeatured: false,
    images: [
      "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?w=400"
    ],
    tags: []
  },
  {
    id: 4,
    name: "Masque Purifiant Argile",
    description: "Élimine les impuretés et resserre les pores",
    price: 24.99,
    discount: 10,
    originalPrice: 27.77,
    category: "masque",
    skinType: ["grasse", "mixte"],
    ingredients: ["Argile verte", "Charbon actif", "Menthe"],
    rating: 4.4,
    reviewCount: 42,
    inStock: true,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?w=400"
    ],
    tags: ["nouveau"]
  },
  {
    id: 5,
    name: "Protection SPF 50+",
    description: "Protection solaire quotidienne non grasse",
    price: 22.99,
    discount: 0,
    originalPrice: 22.99,
    category: "protection",
    skinType: ["toutes"],
    ingredients: ["Zinc oxide", "Vitamine E"],
    rating: 4.6,
    reviewCount: 203,
    inStock: true,
    isFeatured: false,
    images: [
      "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?w=400"
    ],
    tags: ["essentiel"]
  },
  {
    id: 6,
    name: "Contour des Yeux Raffermissant",
    description: "Réduit les cernes et les poches",
    price: 34.99,
    discount: 25,
    originalPrice: 46.65,
    category: "soin yeux",
    skinType: ["mature", "fatiguée"],
    ingredients: ["Caféine", "Acide hyaluronique"],
    rating: 4.2,
    reviewCount: 31,
    inStock: false,
    isFeatured: false,
    images: [
      "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?w=400"
    ],
    tags: []
  }
];

export const categories = [
  { id: 1, name: "Tous les produits", slug: "all", count: 6 },
  { id: 2, name: "Crèmes", slug: "creme", count: 1 },
  { id: 3, name: "Sérums", slug: "serum", count: 1 },
  { id: 4, name: "Nettoyants", slug: "nettoyant", count: 1 },
  { id: 5, name: "Masques", slug: "masque", count: 1 },
  { id: 6, name: "Protection", slug: "protection", count: 1 },
  { id: 7, name: "Soins yeux", slug: "soin-yeux", count: 1 }
];

export const skinTypes = [
  { id: 1, name: "Toutes" },
  { id: 2, name: "Sèche" },
  { id: 3, name: "Normale" },
  { id: 4, name: "Grasse" },
  { id: 5, name: "Mixte" },
  { id: 6, name: "Sensible" },
  { id: 7, name: "Mature" }
];

export const featuredProducts = mockProducts.filter(p => p.isFeatured);